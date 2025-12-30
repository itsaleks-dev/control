import { type User, GUEST_USER, USER_ROLES } from "@/entities/user";
import { ensureAdmin } from "@/entities/user";
import type { CartItem } from "@/entities/cart";
import { mergeCarts } from "@/entities/cart";

import { productsApi } from "@/shared/fakeApi";
import { wait } from "@/shared/lib";

import { DEFAULT_USERS } from "./data/users.data";
import { USERS_API_MESSAGES } from "./users.message";
import { PRODUCTS_API_MESSAGES } from "@/shared/fakeApi/Products/products.messages";

function createApi(seed: User[] = DEFAULT_USERS) {
  let users: User[] = structuredClone(seed);
  let currentUser: User = structuredClone(GUEST_USER);

  const clone = <T>(v: T): T => structuredClone(v);

  return {
    __reset(seed: User[] = DEFAULT_USERS) {
      users = structuredClone(seed);
      currentUser = structuredClone(GUEST_USER);
    },

    async publicRegister(name: string, email: string, _password: string): Promise<User> {
      await wait();

      if (users.some((u) => u.email === email)) {
        throw new Error("Email вже існує");
      }

      const newUser: User = {
        id: `u-${Date.now()}`,
        name,
        email,
        role: USER_ROLES.USER,
        cart: [],
        wishlist: [],
      };

      users.push(newUser);
      currentUser = clone(newUser);

      return clone(newUser);
    },

    async loginByEmail(email: string): Promise<User> {
      await wait();

      const u = users.find((x) => x.email === email);
      if (!u) throw new Error(USERS_API_MESSAGES.USER_NOT_FOUND);

      currentUser = clone(u);
      return clone(u);
    },

    async loginById(id: string): Promise<User> {
      await wait();

      const u = users.find((x) => x.id === id);
      if (!u) throw new Error(USERS_API_MESSAGES.USER_NOT_FOUND);

      currentUser = clone(u);
      return clone(u);
    },

    async getCurrentUser(): Promise<User> {
      await wait();
      return clone(currentUser);
    },

    async logout(): Promise<boolean> {
      await wait();
      currentUser = structuredClone(GUEST_USER);
      return true;
    },

    async getUsers(reqUser: User): Promise<User[]> {
      await wait();
      ensureAdmin(reqUser);
      return clone(users);
    },

    async getUserById(id: string, reqUser: User): Promise<User | undefined> {
      await wait();
      ensureAdmin(reqUser);
      return clone(users.find((u) => u.id === id));
    },

    async createUser(data: Omit<User, "id">, reqUser: User): Promise<User> {
      await wait();
      ensureAdmin(reqUser);

      if (users.some((u) => u.email === data.email)) {
        throw new Error(USERS_API_MESSAGES.EMAIL_EXISTS);
      }

      const newUser: User = {
        id: `u-${Date.now()}`,
        ...data,
        cart: clone(data.cart ?? []),
      };

      users.push(newUser);
      return clone(newUser);
    },

    async updateUser(id: string, patch: Partial<Omit<User, "id">>, reqUser: User): Promise<User> {
      await wait();
      ensureAdmin(reqUser);

      const u = users.find((x) => x.id === id);
      if (!u) throw new Error(USERS_API_MESSAGES.USER_NOT_FOUND);

      Object.assign(u, patch);

      if (currentUser.id === id) {
        currentUser = clone(u);
      }

      return clone(u);
    },

    async deleteUser(id: string, reqUser: User): Promise<boolean> {
      await wait();
      ensureAdmin(reqUser);

      if (id === "admin") {
        throw new Error(USERS_API_MESSAGES.ADMIN_DELETE_FORBIDDEN);
      }

      const before = users.length;
      users = users.filter((u) => u.id !== id);
      return before !== users.length;
    },

    async addToCart(payload: CartItem): Promise<CartItem[]> {
      await wait();

      const product = await productsApi.getProductById(payload.productId);
      if (!product) throw new Error(PRODUCTS_API_MESSAGES.PRODUCT_NOT_FOUND);

      const item = currentUser.cart.find(
        (i) => i.productId === payload.productId && i.volumeValue === payload.volumeValue,
      );

      if (item) {
        item.qty += payload.qty;
      } else {
        currentUser.cart.push({
          productId: payload.productId,
          volumeValue: payload.volumeValue,
          qty: payload.qty,
        });
      }

      currentUser.cart = currentUser.cart.filter((i) => i.qty > 0);

      return clone(currentUser.cart);
    },

    async removeFromCart(payload: { productId: string; volumeValue: number }): Promise<CartItem[]> {
      await wait();

      currentUser.cart = currentUser.cart.filter(
        (i) => !(i.productId === payload.productId && i.volumeValue === payload.volumeValue),
      );

      return clone(currentUser.cart);
    },

    async syncCart(local: CartItem[]): Promise<CartItem[]> {
      await wait();

      if (currentUser.role === USER_ROLES.GUEST) {
        throw new Error(USERS_API_MESSAGES.GUEST_SYNC_FORBIDDEN);
      }

      currentUser.cart = mergeCarts(local, currentUser.cart);
      return clone(currentUser.cart);
    },

    async clearCart(): Promise<CartItem[]> {
      await wait();
      currentUser.cart = [];
      return clone(currentUser.cart);
    },
  };
}

let usersApi = createApi(DEFAULT_USERS);

export const getUsersApi = () => usersApi;
export const __resetUsers = (seed?: User[]) => (usersApi = createApi(seed));
export const createUsersApiForTests = createApi;

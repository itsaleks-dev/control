import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { USER_ROLES } from "@/entities/user";

import { selectUserRole, selectIsAuthenticated } from "@/features/auth/model";
import { openLogin } from "@/features/auth/model";

import * as S from "./UserStatusButton.styled";

export function UserStatusButton() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const role = useAppSelector(selectUserRole);
  const isAuth = useAppSelector(selectIsAuthenticated);

  const onClick = () => {
    if (!isAuth) {
      dispatch(openLogin());
      return;
    }

    if (role === USER_ROLES.ADMIN) {
      navigate("/admin");
    } else {
      navigate("/account");
    }
  };

  const label = role === USER_ROLES.ADMIN ? "Admin" : isAuth ? "Мій кабінет" : "Увійти";

  return (
    <S.Wrapper>
      <S.Button onClick={onClick}>
        <span>{label}</span>
      </S.Button>

      <S.IconButton onClick={onClick}>
        <img src="/icons/user.svg" alt="User" />
      </S.IconButton>
    </S.Wrapper>
  );
}

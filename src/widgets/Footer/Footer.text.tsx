export const FOOTER_TEXT = {
  BRAND: "NEWSHA",

  SCHEDULE: {
    TITLE: "Графік роботи:",
    WEEKDAYS: "Пн – Пт: 09:00 – 18:00",
    WEEKEND: "Сб – Нд: Вихідні",
    PHONE_LABEL: "Телефон: +380 50 412 3042",
  },

  MENU: {
    TITLE: "Меню",
    LINKS: [
      { label: "Головна", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Блог", href: "/blog" },
    ],
  },

  ABOUT: {
    TITLE: "Про нас",
    LINKS: [
      { label: "Про NEWSHA", href: "/about" },
      { label: "Контакти", href: "/contacts" },
      { label: "Співробітництво", href: "/cooperation" },
    ],
  },

  TERMS: {
    TITLE: "Умови",
    LINKS: [
      { label: "Доставка та оплата", href: "/delivery" },
      { label: "Обмін та повернення", href: "/returns" },
      { label: "Публічна оферта", href: "/offer" },
      { label: "Політика конфіденційності", href: "/privacy" },
    ],
  },

  COPYRIGHT: "© 2026 NEWSHA. All rights reserved.",
} as const;

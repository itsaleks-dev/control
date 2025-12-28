import styled from "styled-components";
export const Wrapper = styled.div`
  position: relative;
`;

export const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;

  border-radius: 14px;
  padding: 12px 22px;
  border: 1px solid rgba(255, 255, 255, 0.18);

  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.28)),
    rgba(0, 0, 0, 0.25);

  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);

  box-shadow:
    0 6px 24px rgba(0, 0, 0, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    inset 0 -1px 0 rgba(255, 255, 255, 0.06);

  cursor: pointer;
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);

  span {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #242424;
  }

  &:active {
    transform: translateY(0);
    box-shadow:
      0 4px 18px rgba(0, 0, 0, 0.28),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  /* Скрываем кнопку на tablet и меньше */
  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;

export const IconButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
  background: none;

  img {
    width: 36px;
    height: 36px;
    display: block;
    filter: ${({ theme }) => (theme.mode === "dark" ? "invert(1) brightness(1.2)" : "none")};
  }

  /* Показываем иконку на tablet и меньше */
  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: flex;
  }
`;

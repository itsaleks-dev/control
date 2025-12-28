import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { selectUserRole, selectIsAuthenticated } from "@/features/auth/model/auth.selectors";
import { openAuthModal } from "@/features/auth";
import { USER_ROLES } from "@/entities/user";

import * as S from "./UserStatusButton.styled";

export function UserStatusButton() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const role = useAppSelector(selectUserRole);
  const isAuth = useAppSelector(selectIsAuthenticated);

  const onClick = () => {
    if (!isAuth) {
      dispatch(openAuthModal("login"));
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

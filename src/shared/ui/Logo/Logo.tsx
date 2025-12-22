import type { FC } from "react";
import { LogoImg } from "./Logo.styled";

interface Props {
  size?: "sm" | "md";
}

export const Logo: FC<Props> = ({ size = "md" }) => {
  return <LogoImg $size={size} alt="Newsha" />;
};

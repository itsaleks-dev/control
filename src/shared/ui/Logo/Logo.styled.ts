import styled from "styled-components";

export const LogoImg = styled.img<{ $size: "sm" | "md" }>`
  display: block;
  content: url(${({ theme }) => theme.assets.logo});
  height: ${({ $size }) => ($size === "sm" ? "18px" : "22px")};
  transition: height 0.25s ease;
`;

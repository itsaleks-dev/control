import styled from "styled-components";

export const HeaderRoot = styled.header`
  position: relative;
  z-index: 2000;

  backdrop-filter: blur(16px) saturate(160%);
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
`;

export const HoverRoot = styled.div`
  position: relative;
`;

export const HeaderInner = styled.div`
  ${({ theme }) => theme.mixins.gridHeader};
  height: 100px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptopXL}) {
    height: 60px;
  }
`;

export const Logo = styled.div`
  img {
    height: 22px;
    display: block;
    content: url(${({ theme }) => theme.assets.logo});

    @media (max-width: ${({ theme }) => theme.breakpoints.laptopXL}) {
      height: 20px;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
      height: 18px;
    }
  }
`;

export const Actions = styled.div`
  ${({ theme }) => theme.mixins.flexCenter};
  justify-content: flex-end;
  gap: 15px;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    [data-theme-toggle] {
      display: none;
    }
  }

  button:not([data-theme-toggle]) {
    background: none;
    border: none;
    cursor: pointer;

    img {
      ${({ theme }) => theme.mixins.iconsSize};
      display: block;

      filter: ${({ theme }) => (theme.mode === "dark" ? "invert(1) brightness(1.2)" : "none")};
    }
  }
`;

// если ты используешь LogoImg в LogoLink — оставляем:
export const LogoImg = styled.img<{ $size: "sm" | "md" }>`
  display: block;
  content: url(${({ theme }) => theme.assets.logo});
  height: ${({ $size }) => ($size === "sm" ? "18px" : "22px")};
  transition: height 0.25s ease;
`;

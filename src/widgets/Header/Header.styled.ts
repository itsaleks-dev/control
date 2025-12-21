import styled from 'styled-components';

export const HeaderRoot = styled.header``;

export const HeaderInner = styled.div`
  ${({ theme }) => theme.mixins.gridHeader};
  height: 80px;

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

export const Nav = styled.nav`
  display: flex;
  gap: 30px;

  a {
    position: relative;
    font-size: 14px;
    color: #111111;

    &::after {
      content: '';
      position: absolute;
      left: 0%;
      bottom: -5px;
      width: 0;
      height: 1px;
      background-color: ${({ theme }) => theme.colors.text.primary};
      transition: width 0.2s ease-in-out;
    }

    &:hover::after {
      width: 100%;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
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

      filter: ${({ theme }) => (theme.mode === 'dark' ? 'invert(1) brightness(1.2)' : 'none')};
    }
  }
`;

export const LogoImg = styled.img<{ $size: 'sm' | 'md' }>`
  display: block;
  content: url(${({ theme }) => theme.assets.logo});
  height: ${({ $size }) => ($size === 'sm' ? '18px' : '22px')};
  transition: height 0.25s ease;
`;

import styled from "styled-components";

export const FooterRoot = styled.footer`
  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.1);
`;

export const FooterInner = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 1fr;
  padding: 60px 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    gap: 20px;
  }
`;

export const FooterTitle = styled.div`
  margin-bottom: 18px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #242424;
`;

export const FooterText = styled.div`
  font-size: 12px;
  line-height: 1.8;
  letter-spacing: 0.16em;
`;

export const FooterLink = styled.a`
  display: block;
  margin-bottom: 14px;
  font-size: 12px;
  text-decoration: none;
  letter-spacing: 0.16em;
  color: #242424;
`;

export const FooterLogo = styled.div`
  margin-bottom: 10px;

  img {
    height: 18px;
  }
`;

export const FooterBottom = styled.div`
  border-top: 1px solid rgba(0, 0, 0, 0.18);
  padding: 20px 0;
  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 10px;
  letter-spacing: 0.22em;
  opacity: 0.7;
`;

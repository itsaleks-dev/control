import styled from "styled-components";

export const FooterRoot = styled.footer`
  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);

  background: rgba(255, 255, 255, 0.85);
  border-top: 1px solid rgba(0, 0, 0, 0.14);
  box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.1);

  color: #111;
`;

export const FooterInner = styled.div`
  padding: 120px 0;

  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr 1fr;
  gap: 120px;
`;

export const FooterTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  margin-top: 10px;
  margin-bottom: 28px;
  color: #111;
`;

export const FooterText = styled.div`
  font-size: 14px;
  line-height: 1.8;
  letter-spacing: 0.12em;
`;

export const FooterLink = styled.a`
  display: block;
  font-size: 14px;
  margin-bottom: 14px;
  opacity: 0.7;
  text-decoration: none;
  color: #242424;
  letter-spacing: 0.12em;

  &:hover {
    opacity: 1;
  }
`;

export const FooterLogo = styled.div`
  font-size: 28px;
  letter-spacing: 0.28em;
  font-weight: 600;
  margin-bottom: 20px;
`;

export const FooterBottom = styled.div`
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  padding: 20px 0;
  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 11px;
  letter-spacing: 0.32em;
  opacity: 0.45;
`;

export const FooterColumn = styled.div`
  position: relative;
  transition: 0.6s cubic-bezier(0.16, 1, 0.3, 1);

  &:before {
    content: "";
    position: absolute;
    inset: -20px;
    background: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.35), transparent 60%);
    opacity: 0;
    pointer-events: none;
    transition: 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover:before {
    opacity: 1;
  }
`;

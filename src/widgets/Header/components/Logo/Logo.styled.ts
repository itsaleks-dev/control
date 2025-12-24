import styled from "styled-components";

export const MainLogo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;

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

export const Tagline = styled.span`
  font-size: 9.3px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  font-weight: 500;

  color: ${({ theme }) => theme.colors.text.muted};

  margin-left: 0;
  white-space: nowrap;

  opacity: 0.75;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: none;
  }
`;

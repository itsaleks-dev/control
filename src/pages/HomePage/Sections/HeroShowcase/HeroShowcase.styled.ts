import styled from "styled-components";

export const Root = styled.section`
  height: 640px;
  display: grid;
  grid-template-columns: 1fr 0.3fr 1fr;
  margin-top: 60px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    height: 580px;
    margin-top: 40px;
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.laptopXL}) {
    height: 560px;
    margin-top: 30px;
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    height: 540px;
    margin-top: 20px;
    display: flex;
    flex-direction: column;
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 600px;
    margin-top: 10px;
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.2);
  }
`;

import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const ErrorText = styled.div.attrs({
  role: "alert",
})`
  margin-top: 4px;
  font-size: 12px;
  color: #d64545;
  line-height: 1.3;

  animation: ${fadeIn} 0.2s ease-out;
`;

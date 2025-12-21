import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Label = styled.label`
  font-size: 14px;
`;

export const StyledInput = styled.input`
  padding: 10px 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
`;

export const ErrorText = styled.span`
  font-size: 12px;
  color: red;
`;

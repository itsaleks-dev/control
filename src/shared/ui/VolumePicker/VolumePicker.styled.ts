import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 12px 0;
`;

export const Option = styled.button<{ $active: boolean }>`
  padding: 10px 16px;
  border-radius: 12px;
  cursor: pointer;

  font-size: 14px;
  font-weight: 500;

  background: ${({ $active }) => ($active ? "#000" : "rgba(0, 0, 0, 0.05)")};
  color: ${({ $active }) => ($active ? "#fff" : "#555")};

  border: none;
  transition: 0.2s ease;

  &:hover {
    background: ${({ $active }) => ($active ? "#111" : "rgba(0, 0, 0, 0.15)")};
  }
`;

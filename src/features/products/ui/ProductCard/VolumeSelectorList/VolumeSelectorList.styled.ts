import styled from "styled-components";

export const VolumeSelector = styled.div`
  position: absolute;
  z-index: 2;
  top: 50%;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  transform: translateY(-50%);
`;

export const VolumeOption = styled.button<{ $active: boolean }>`
  padding: 10px ${({ $active }) => ($active ? "18px" : "10px")};
  border: none;
  border-radius: 10px 0 0 10px;
  background: ${({ $active }) => ($active ? "#242424" : "rgba(255, 255, 255, 0.85)")};
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.text.inverse : theme.colors.text.primary};
  transition: 0.25s;
  cursor: pointer;

  &:hover {
    background: ${({ $active }) => ($active ? "#242424" : "#ffffff")};
    padding: 10px ${({ $active }) => ($active ? "24px" : "14px")};
  }
`;

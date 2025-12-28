import styled from "styled-components";
import { Link } from "react-router-dom";

export const Wrapper = styled.div`
  display: none;
  top: 0;
  z-index: 1000;
  background: ${({ theme }) => theme.background.bg.page};
  padding: 10px 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.laptop}) {
    display: block;
  }
`;

export const Inner = styled.div`
  position: relative;
`;

export const Input = styled.input`
  width: 100%;
  height: 50px;
  border-radius: 14px;
  border: none;
  padding: 0 16px;
  font-size: 16px;
  background: rgba(0, 0, 0, 0.04);
  outline: none;
`;

export const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;

  margin-top: 8px;
  background: white;
  border-radius: 18px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.22);
  z-index: 2000;

  max-height: 320px;
  overflow-y: auto;

  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }

  animation: dropdown 0.18s ease;

  @keyframes dropdown {
    from {
      opacity: 0;
      transform: translateY(-6px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;

export const Item = styled(Link)`
  display: flex;
  gap: 14px;
  padding: 14px 16px;
  text-decoration: none;
  color: #000;
  align-items: center;

  &:hover {
    background: rgba(0, 0, 0, 0.04);
  }

  img {
    width: 46px;
    height: 46px;
    object-fit: cover;
    border-radius: 10px;
  }

  small {
    opacity: 0.6;
    font-size: 12px;
  }
`;

export const State = styled.div`
  margin-top: 14px;
  padding: 14px;
  border-radius: 14px;
  text-align: center;
  font-size: 13px;
  color: #555;
`;

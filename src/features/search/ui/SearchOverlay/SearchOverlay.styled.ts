import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`from{opacity:0}to{opacity:1}`;
const fadeOut = keyframes`from{opacity:1}to{opacity:0}`;

const slideIn = keyframes`
from{opacity:0;transform:translate(-50%,12px) scale(.98)}
to{opacity:1;transform:translate(-50%,0) scale(1)}
`;

const slideOut = keyframes`
from{opacity:1;transform:translate(-50%,0) scale(1)}
to{opacity:0;transform:translate(-50%,12px) scale(.98)}
`;

export const Overlay = styled.div<{ $closing?: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 1800;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(6px);
  animation: ${({ $closing }) => ($closing ? fadeOut : fadeIn)} 0.26s ease forwards;
`;

export const Panel = styled.div<{ $closing?: boolean }>`
  position: fixed;
  top: 120px;
  left: 50%;
  transform: translateX(-50%);
  width: min(960px, calc(100vw - 40px));
  max-height: calc(100vh - 96px);
  z-index: 1900;
  padding: 30px 20px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  box-shadow: 0 30px 120px rgba(0, 0, 0, 0.35);
  animation: ${({ $closing }) => ($closing ? slideOut : slideIn)} 0.28s
    cubic-bezier(0.16, 1, 0.3, 1);
`;

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
`;

export const InputStyled = styled.input`
  flex: 1;
  height: 52px;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
  padding: 0 16px;
  background: #f4f3f2;
  font-size: 14px;
  color: #111111;

  &::placeholder {
    color: #999999;
  }

  &:focus {
    outline: none;
    background: #ffffff;
    border-color: #f6b900;
  }
`;

export const CloseButton = styled.button`
  width: 26px;
  height: 26px;
  border-radius: 999px;
  border: none;
  background: #242424;
  color: #ffffff;
  font-size: 18px;
  cursor: pointer;
  transition: 0.2s;
  &:hover {
    transform: translateY(-1px);
  }
`;

export const Results = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-height: 420px;
  overflow-y: auto;
`;

export const ResultItem = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 2fr) auto;
  align-items: center;
  column-gap: 15px;
  padding: 12px 14px;
  border-radius: 16px;
  background: #ffffff;
  transition: 0.16s;
  cursor: pointer;

  &:hover {
    transform: translateY(-1px);
  }
`;

export const ResultThumb = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 10px;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ResultInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const ResultTitle = styled.div`
  font-weight: 600;
  color: #242424;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export const ResultPrice = styled.div`
  font-weight: 700;
  color: #242424;
`;

export const LoadingText = styled.div`
  text-align: center;
  padding: 30px 0;
  color: #777777;
`;

export const EmptyState = styled(LoadingText)``;

export const ViewAllLink = styled.button`
  margin-top: 14px;
  padding: 14px;
  border-radius: 12px;
  border: 1px dashed #cccccc;
  background: transparent;
  color: #242424;
  font-weight: 600;
  cursor: pointer;
`;

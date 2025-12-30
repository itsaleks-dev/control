import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to   { opacity: 0; }
`;

const slideInCenter = keyframes`
  from { opacity: 0; transform: translate(-50%, 12px) scale(0.98); }
  to   { opacity: 1; transform: translate(-50%, 0) scale(1); }
`;

const slideOutCenter = keyframes`
  from { opacity: 1; transform: translate(-50%, 0) scale(1); }
  to   { opacity: 0; transform: translate(-50%, 12px) scale(0.98); }
`;

export const Overlay = styled.div<{ $closing?: boolean }>`
  animation: ${({ $closing }) => ($closing ? fadeOut : fadeIn)} 0.26s ease forwards;
`;

export const Panel = styled.div<{ $closing?: boolean }>`
  position: fixed;
  top: 110px;
  left: 50%;
  transform: translateX(-50%);
  width: min(640px, calc(100vw - 32px));
  max-height: calc(100dvh - 140px);
  display: flex;
  flex-direction: column;
  z-index: 1900;
  padding: 18px 18px 16px;
  border-radius: 16px;

  animation: ${({ $closing }) => ($closing ? slideOutCenter : slideInCenter)} 0.26s
    cubic-bezier(0.16, 1, 0.3, 1);

  @media (max-width: 720px) {
    width: calc(100vw - 24px);
    max-height: calc(100dvh - 160px);
    padding: 16px 14px 12px;
    border-radius: 14px;
  }
`;

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
  gap: 12px;
`;

export const InputStyled = styled.input<{ $hasValue?: boolean }>`
  flex: 1;
  outline: none;
  border: none;
  border-radius: 12px;
  padding: 10px 0;
  padding-left: 40px;

  background-size: 18px;

  color: ${({ theme }) => theme.colors.text.primary};

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.muted};
  }
`;

export const CloseButton = styled.button`
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;

  cursor: pointer;

  transition:
    background 0.18s ease,
    transform 0.16s ease,
    box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

export const Results = styled.div`
  display: flex;
  flex-direction: column;
  max-height: 320px;
  overflow-y: auto;
  gap: 10px;
`;

export const ResultItem = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  padding: 15px 12px;
  gap: 14px;
  border-radius: 12px;
  cursor: pointer;

  transition:
    background 0.16s ease,
    transform 0.16s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

export const ResultThumb = styled.div`
  width: 52px;
  height: 52px;
  overflow: hidden;
  border-radius: 10px;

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
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  overflow: hidden;
  letter-spacing: 0.3px;
  text-overflow: ellipsis;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const ResultPrice = styled.div`
  font-weight: 700;
  white-space: nowrap;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const LoadingText = styled.div`
  color: ${({ theme }) => theme.colors.text.soft};
`;

export const EmptyState = styled.div`
  color: ${({ theme }) => theme.colors.text.soft};
`;

export const VolumeList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
`;

export const VolumePill = styled.span`
  padding: 3px 8px;
  border-radius: 8px;

  line-height: 1;
  white-space: nowrap;
`;

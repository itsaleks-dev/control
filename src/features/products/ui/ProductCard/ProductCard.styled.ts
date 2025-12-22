import styled from "styled-components";
import { Link } from "react-router-dom";

export const Card = styled.article`
  position: relative;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: #f2f1ef;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  will-change: transform;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }
`;

/** кликабельная подложка */
export const CardLink = styled(Link)`
  position: absolute;
  inset: 0;
  z-index: 1;
`;

/**
 * ❌ aspect-ratio убрали
 * ✅ padding-hack — стабильнее при resize
 */
export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  padding-top: 100%;
  overflow: hidden;
`;

export const Image = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const WishlistBtn = styled.button<{ $active?: boolean }>`
  position: absolute;
  z-index: 2;
  top: 10px;
  left: 12px;
  width: 26px;
  height: 26px;

  display: flex;
  align-items: center;
  justify-content: center;

  background: none;
  border: none;
  cursor: pointer;

  img {
    width: 26px;
    height: 26px;
    opacity: ${({ $active }) => ($active ? 1 : 0.85)};
    transform: ${({ $active }) => ($active ? "scale(1.05)" : "scale(1)")};
    transition:
      transform 0.2s ease,
      opacity 0.2s ease;
  }

  &:hover img {
    transform: scale(1.15);
    opacity: 1;
  }
`;

export const BadgesRow = styled.div`
  position: absolute;
  z-index: 2;
  top: 12px;
  right: 12px;
  display: flex;
  gap: 6px;
`;

export const Badge = styled.span<{ $variant?: "secondary" }>`
  padding: 4px 8px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 8px;
  background: ${({ $variant }) => ($variant === "secondary" ? "#d4e6ff" : "#ffe8d4")};
  color: ${({ $variant }) => ($variant === "secondary" ? "#1554a5" : "#a55200")};
`;

export const BottomPanel = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 5px 5px;
  padding: 10px 12px;
  gap: 10px;
  border-radius: 12px;
  background: #f2f1ef;
`;

export const RatingRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const PriceSmall = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: 18px;
  }
`;

export const Title = styled.h3`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 60px;

  .en {
    font-size: 13px;
    font-weight: 700;
  }

  .ua {
    font-size: 12px;
    font-weight: 500;
    margin-top: 2px;
    opacity: 0.7;
  }
`;

export const TagRow = styled.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;

  will-change: opacity, transform;
`;

export const Tag = styled.span`
  font-size: 10px;
  white-space: nowrap;
  color: #242424;
`;

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const BuyButton = styled.button`
  z-index: 2;
  flex: 1;
  padding: 10px 0;
  border: none;
  border-radius: 12px;
  background: #242424;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  transition:
    background 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: #ffffff;
    color: #242424;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

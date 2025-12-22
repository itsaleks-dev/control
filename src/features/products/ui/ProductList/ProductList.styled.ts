import styled from "styled-components";
import { PageContainer } from "@/shared";

export const PageSection = styled.section`
  width: 100%;
  padding-bottom: 40px;
`;

export const Inner = styled(PageContainer)``;

export const SectionHeader = styled.div`
  margin-bottom: 24px;
  display: flex;
  justify-content: center;
  text-align: center;
`;

export const SectionTitle = styled.h1`
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

/**
 * ⚡ Фиксированная сетка → меньше перерасчётов при resize
 */
export const Grid = styled.div`
  display: grid;
  gap: 28px;

  grid-template-columns: repeat(4, 1fr);

  @media (max-width: 1400px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const EmptyState = styled.p`
  margin-top: 40px;
  font-size: 14px;
  text-align: center;
  color: #8a8a8a;
`;

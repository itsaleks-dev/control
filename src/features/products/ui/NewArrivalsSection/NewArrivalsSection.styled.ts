import styled from "styled-components";

import { PageContainer } from "@/shared";

export const Section = styled.section`
  margin-top: 40px;
`;

export const Container = styled(PageContainer)`
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  margin-bottom: 24px;
  text-align: center;
`;

export const Title = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`;

export const Subtitle = styled.p`
  margin-top: 6px;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text.muted};
`;

export const List = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    padding-bottom: 10px;

    scroll-snap-type: x mandatory;

    &::-webkit-scrollbar {
      height: 0;
    }
  }
`;

export const Item = styled.div`
  scroll-snap-align: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-width: 75%;
  }

  @media (max-width: 480px) {
    min-width: 85%;
  }
`;

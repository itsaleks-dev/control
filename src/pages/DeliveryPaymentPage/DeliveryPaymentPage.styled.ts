import styled from "styled-components";

export const PageRoot = styled.div`
  margin: 0 auto;
  padding: 40px 0 80px;
  display: flex;
  flex-direction: column;
  gap: 60px;
`;

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SectionHeader = styled.div``;

export const Title = styled.div`
  font-size: 24px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 10px;
`;

export const Subtitle = styled.div`
  font-size: 16px;
  letter-spacing: 0.22em;
  opacity: 0.65;
  color: ${({ theme }) => theme.colors.text.muted};
`;

export const Block = styled.div`
  position: relative;
  padding: 60px;
  border-radius: 16px;

  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  box-shadow:
    0 40px 120px rgba(0, 0, 0, 0.07),
    inset 0 1px 0 rgba(255, 255, 255, 0.65);

  transition: 0.7s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: translateY(-2px);
    box-shadow:
      0 60px 160px rgba(0, 0, 0, 0.12),
      inset 0 1px 0 rgba(255, 255, 255, 0.85);
  }
`;

export const Headline = styled.h3`
  font-size: 14px;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.text.muted};
  margin-bottom: 32px;
`;

export const Text = styled.p`
  font-size: 15px;
  line-height: 2.1;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.colors.text.primary};
  white-space: pre-line;
`;

import styled from "styled-components";

export const RatingWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const Stars = styled.div`
  display: flex;
  gap: 1px;

  span {
    color: ${({ theme }) => theme.colors.text.rating.star};
  }
`;

export const RatingValue = styled.span`
  font-weight: 600;
`;

export const RatingCount = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.soft};
`;

import styled from "styled-components";

export const Section = styled.section`
  padding: 10px 0;
  text-align: center;
`;

export const Eyebrow = styled.div`
  display: inline-block;
  padding: 10px 80px;
  border-radius: 8px;
  margin-bottom: 80px;
  background: #f2f1ef;

  font-size: 12px;
  letter-spacing: 0.38em;
  text-transform: uppercase;
  font-weight: 600;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 120px;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
    gap: 70px;
  }
`;

export const Item = styled.div`
  position: relative;
  padding: 0 40px;

  &:not(:last-child)::after {
    content: "";
    position: absolute;
    top: 0;
    right: -60px;
    width: 1px;
    height: 100%;
    background: rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 1100px) {
    &:not(:last-child)::after {
      display: none;
    }
  }
`;

export const Title = styled.h3`
  min-height: 50px;
  font-size: 19px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  font-weight: 500;
  margin-bottom: 20px;
`;

export const Text = styled.p`
  font-size: 16px;
  line-height: 1.75;
  color: rgba(0, 0, 0, 0.75);
`;

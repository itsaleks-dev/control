import styled from "styled-components";

export const Section = styled.section`
  text-align: center;
`;

export const Eyebrow = styled.div`
  display: inline-block;
  margin-bottom: 60px;
  padding: 10px 20px;
  border-radius: 6px;
  background: #f2f1ef;
  font-size: 14px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  font-weight: 700;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 100px;
`;

export const Item = styled.div`
  position: relative;
  padding: 0 20px;

  &:not(:last-child)::after {
    content: "";
    position: absolute;
    top: 0;
    right: -60px;
    width: 1px;
    height: 100%;
    background: rgba(0, 0, 0, 0.1);
  }
`;

export const Title = styled.h3`
  min-height: 50px;
  margin-bottom: 20px;
  font-size: 16px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-weight: 500;
`;

export const Text = styled.p`
  font-size: 14px;
  line-height: 1.7;
  color: rgba(0, 0, 0, 0.75);
`;

import styled from "styled-components";

export const Section = styled.section`
  color: #242424;
`;

export const Header = styled.div`
  padding-bottom: 20px;
  color: #242424;
`;

export const Title = styled.h2`
  font-size: 24px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 5px;
`;

export const Subtitle = styled.div`
  font-size: 16px;
  letter-spacing: 0.22em;
  opacity: 0.65;
`;

export const Root = styled.div`
  position: relative;

  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 140px;

  padding: 60px 0;
  border-radius: 12px;

  background:
    radial-gradient(1100px 380px at 50% 0%, rgba(255, 255, 255, 0.55), transparent 30%),
    linear-gradient(180deg, #ece9e3 20%, #dedad2 80%, #cfcac2 100%);

  box-shadow:
    inset 0 6px 120px rgba(255, 255, 255, 0.9),
    inset 0 -20px 120px rgba(0, 0, 0, 0.25);
`;

export const Left = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 560px;
  margin-left: 40px;
  color: #1f1f1d;
`;

export const Headline = styled.h3`
  font-size: 42px;
  line-height: 1.4;
  letter-spacing: 0.18em;
  text-transform: uppercase;
`;

export const Benefits = styled.ul`
  margin-top: 50px;
  list-style: none;
  padding: 0;
  display: grid;
  gap: 20px;

  li {
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0.18em;
    opacity: 0.85;
    color: #1f1f1d;
  }
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
`;

export const Form = styled.form`
  width: 520px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.85), rgba(230, 226, 216, 0.95));
  backdrop-filter: blur(20px);
  border-radius: 26px;
  padding: 56px;
  display: grid;
  gap: 22px;
  box-shadow:
    0 30px 90px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
`;

export const Note = styled.div`
  margin-top: 10px;
  text-align: center;
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(0, 0, 0, 0.85);
`;

export const Input = styled.input`
  background: rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.12);
  padding: 16px 18px;
  border-radius: 12px;
  color: #242424;

  &::placeholder {
    color: rgba(0, 0, 0, 0.9);
  }
`;

export const Textarea = styled.textarea`
  resize: none;
  height: 120px;
  background: rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.12);
  padding: 16px 18px;
  border-radius: 12px;
  color: #242424;

  &::placeholder {
    color: rgba(0, 0, 0, 0.5);
  }
`;

export const Button = styled.button`
  height: 56px;
  margin-top: 12px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  letter-spacing: 0.32em;
  font-weight: 600;
  border: none;
  cursor: pointer;
`;

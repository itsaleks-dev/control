import styled from "styled-components";

export const Root = styled.section`
  height: 640px;
  margin-top: 20px;
  border-radius: 12px;
  display: grid;
  grid-template-columns: 1fr 0.3fr 1fr;

  background: #fff;

  /* если хочешь “дороже” */
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
`;

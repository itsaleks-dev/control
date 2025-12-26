import styled from "styled-components";

export const Wrapper = styled.div<{ $fullscreen?: boolean }>`
  ${({ $fullscreen }) =>
    $fullscreen
      ? `
        position: fixed;
        inset: 0;
        z-index: 9999;

        display: grid;
        place-items: center;

        background: rgba(255, 255, 255, 0.75);
        backdrop-filter: blur(14px) saturate(160%);
      `
      : `
        min-height: 100vh;
        display: grid;
        place-items: center;
        background: #ffffff;
      `}
`;

export const Text = styled.div`
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.text.muted};
`;

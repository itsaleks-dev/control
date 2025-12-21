import { css } from "styled-components";

export const mixins = {
  flexCenter: css`
    display: flex;
    align-items: center;
  `,

  flexColumn: css`
    display: flex;
    flex-direction: column;
  `,

  gridHeader: css`
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
  `,

  iconsSize: css`
    width: 22px;
    height: 22px;
  `,
} as const;

import {
  background,
  backgroundDark,
  breakpoints,
  colors,
  colorsDark,
  containers,
  fonts,
  mixins,
  typography,
} from "./variables";

export const lightTheme = {
  background,
  colors,
  breakpoints,
  containers,
  fonts,
  mixins,
  typography,
  assets: {
    logo: "/logo/logo_newsha.svg",
  },
};

export const darkTheme = {
  background: backgroundDark,
  colors: colorsDark,
  breakpoints,
  containers,
  fonts,
  mixins,
  typography,
  assets: {
    logo: "/logo/logo_newsha_white.svg",
  },
};

export type ThemeType = typeof lightTheme;

import "styled-components";
import type { ThemeType } from "@/shared/themes/theme";
import type { ThemeMode } from "@/app/providers/ThemeProvider/themeContext";

declare module "styled-components" {
  export interface DefaultTheme extends ThemeType {
    mode: ThemeMode;
  }
}

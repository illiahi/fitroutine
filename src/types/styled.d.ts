import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      primaryLight: string;
      background: string;
      backgroundLight: string;

      text: string;
      textSecondary: string;
      textTertiary: string;

      border: string;
    };
  }
}

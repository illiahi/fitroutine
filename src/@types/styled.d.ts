import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      background: string;

      text: string;
      textSecondary: string;
      textTertiary: string;

      border: string;
    };

    radius: {
      12: string;
      14: string;
      20: string;
    };
  }
}

import { DefaultTheme } from "styled-components";

export const theme: DefaultTheme = {
  colors: {
    primary: "#84CC16",
    primaryLight: "#ECFCCB",
    background: "#F8FAFC",
    backgroundLight: "#F1F5F9",

    text: "#0F172A",
    textSecondary: "#475569",
    textTertiary: "#94A3B8",

    border: "#E2E8F0",
  },
} as const;

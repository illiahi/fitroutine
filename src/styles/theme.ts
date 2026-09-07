import { DefaultTheme } from "styled-components";

export const theme: DefaultTheme = {
  colors: {
    primary: "#84CC16",
    background: "#F8FAFC",

    text: "#0F172A",
    textSecondary: "#475569",
    textTertiary: "#94A3B8",

    border: "#E2E8F0",
  },

  radius: {
    12: "12px",
    14: "14px",
    20: "20px",
  },
} as const;

import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html,
  body,
  #root {
    width: 100%;
    min-height: 100%;
  }

  body {
    font-family:
      Arial,
      sans-serif;

    background: ${({ theme }) => theme.colors.background};

    color: ${({ theme }) => theme.colors.text};
  }

  button,
  input {
    font: inherit;
  }

  button {
    border: none;
    background: none;
    cursor: pointer;
  }

`;

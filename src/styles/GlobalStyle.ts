import { createGlobalStyle } from "styled-components";
import "@assets/fonts/fonts.css";

export const GlobalStyle = createGlobalStyle`
  * {
    padding: 0;
    margin: 0;
  }
  *,:after,:before {
    -webkit-box-sizing: inherit;
    -moz-box-sizing: inherit;
    box-sizing: inherit;
  }
  html, body, div, span, applet, object, iframe,
  h1, h2, h3, h4, h5, h6, p, blockquote, pre,
  a, abbr, acronym, address, big, cite, code,
  del, dfn, em, img, ins, kbd, q, s, samp,
  small, strike, strong, sub, sup, tt, var,
  b, u, i, center,
  dl, dt, dd, ol, ul, li,
  fieldset, form, label, legend,
  table, caption, tbody, tfoot, thead, tr, th, td,
  article, aside, canvas, details, embed,
  figure, figcaption, footer, header, hgroup,
  menu, nav, output, ruby, section, summary,
  time, mark, audio, video {
    margin: 0;
    padding: 0;
    border: 0;
    font-size: 100%;
    font: inherit;
    vertical-align: baseline;
  }
  html, body {
    width: 100%;
    height: 100%;
  }
  article, aside, details, figcaption, figure, main,
  footer, header, hgroup, menu, nav, section {
    display: block;
  }
  ol, ul {
    list-style: none;
  }
  blockquote, q {
    quotes: none;
  }
  blockquote:before, blockquote:after,
  q:before, q:after {
    content: '';
    content: none;
  }
  table {
    border-collapse: collapse;
    border-spacing: 0;
  }
  html {
    -webkit-box-sizing: border-box;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
    font-size: 16px;
  }
  body {
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
    font-family: 'gothicA1', sans-serif;
  }
  a {
    text-decoration: none;
    color:inherit;
  }
  button {
    overflow:visible;
    border:0;
    color:inherit;
    font-size: inherit;
    font-family: inherit;
    background-color:transparent;
    padding: 0;
    cursor:pointer;
    outline: none;
  }
  input, button, textarea, select {
    font-size: inherit;
    font-family: inherit;
    color: inherit;
    line-height: inherit;
    border: 0;
    background-color: transparent;
    outline: none;
  }
  img {
    max-width: 100vw;
  }
`;

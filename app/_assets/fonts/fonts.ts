import localFont from "next/font/local";

export const gothicA1 = localFont({
  src: [
    {
      path: "./gothicA1/GothicA1-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "./gothicA1/GothicA1-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-gothic-a1",
  display: "swap",
  preload: false,
  fallback: ["Arial", "sans-serif"],
});

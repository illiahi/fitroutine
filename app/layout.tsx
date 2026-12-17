import type { Metadata } from "next";
import { gothicA1 } from "@/app/_assets/fonts/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "FitRoutine",
    template: "%s | FitRoutine",
  },
  description: "운동 루틴 및 운동 기록 관리 서비스",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="ko" className={gothicA1.variable}>
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;

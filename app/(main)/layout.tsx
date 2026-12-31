import type { ReactNode } from "react";
import AuthGuard from "@components/AuthGuard";

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return <AuthGuard>{children}</AuthGuard>;
};

export default MainLayout;

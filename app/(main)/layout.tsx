import type { ReactNode } from "react";
import AuthGuard from "@components/AuthGuard";
import Header from "./_components/common/Header";
import Dockbar from "./_components/common/Dockbar";

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <AuthGuard>
      <div className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1 px-5">{children}</main>
        <Dockbar />
      </div>
    </AuthGuard>
  );
};

export default MainLayout;

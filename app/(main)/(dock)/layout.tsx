import type { ReactNode } from "react";
import Dockbar from "@main-components/common/Dockbar";

type DockLayoutProps = {
  children: ReactNode;
};

const DockLayout = ({ children }: DockLayoutProps) => {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="flex-1 px-5 pb-25">{children}</main>
      <Dockbar />
    </div>
  );
};

export default DockLayout;

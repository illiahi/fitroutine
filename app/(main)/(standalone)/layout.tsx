import type { ReactNode } from "react";

type StandaloneLayoutProps = {
  children: ReactNode;
};

const StandaloneLayout = ({ children }: StandaloneLayoutProps) => {
  return <main className="flex min-h-dvh flex-col px-5">{children}</main>;
};

export default StandaloneLayout;

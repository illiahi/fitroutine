import type { ReactNode } from "react";

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border bg-white p-4">Header</header>

      <main className="flex-1">{children}</main>

      <nav className="border-t border-border bg-white p-4">Bottom Navigation</nav>
    </div>
  );
};

export default MainLayout;

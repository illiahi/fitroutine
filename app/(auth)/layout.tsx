import type { ReactNode } from "react";
import AuthGuard from "@components/AuthGuard";

type AuthLayoutProps = {
  children: ReactNode;
};

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <AuthGuard guestOnly>
      <main className="flex min-h-dvh items-center justify-center">{children}</main>
    </AuthGuard>
  );
};

export default AuthLayout;

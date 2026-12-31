import { Suspense, type ReactNode } from "react";
import Loading from "@/app/loading";
import { redirect } from "next/navigation";
import { getSession, requireSession } from "@lib/session";

type AuthGuardProps = {
  children: ReactNode;
  guestOnly?: boolean;
};

const AuthCheck = async ({ children, guestOnly }: AuthGuardProps) => {
  if (guestOnly) {
    const session = await getSession();

    if (session) {
      redirect("/");
    }
  } else {
    await requireSession();
  }

  return children;
};

const AuthGuard = ({ children, guestOnly = false }: AuthGuardProps) => {
  return (
    <Suspense fallback={<Loading />}>
      <AuthCheck guestOnly={guestOnly}>{children}</AuthCheck>
    </Suspense>
  );
};

export default AuthGuard;

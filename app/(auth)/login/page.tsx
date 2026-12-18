import type { Metadata } from "next";
import Image from "next/image";
import AuthGuard from "@components/AuthGuard";
import GoogleLoginButton from "./_components/GoogleLoginButton";

export const metadata: Metadata = {
  title: "로그인",
};

const LoginPage = () => {
  return (
    <AuthGuard guestOnly>
      <div className="flex min-h-dvh w-full max-w-105 flex-col px-5">
        <section className="flex flex-1 flex-col items-center justify-center py-8">
          <figure className="mb-4 size-38">
            <Image
              src="/images/common/logo.svg"
              alt="FitRoutine Logo"
              width={152}
              height={152}
              className="size-full"
            />
          </figure>

          <p className="text-[1.5625rem] leading-none font-extrabold tracking-[-0.024em]">
            FitRoutine
          </p>

          <p className="mt-6.5 text-center text-3xl/10 font-extrabold tracking-[-0.026667em]">
            오늘의 운동이
            <br />
            내일의 변화를 만듭니다.
          </p>

          <p className="mt-3 text-center text-[0.9375rem]/6 font-medium tracking-[-0.013333em] text-secondary">
            운동을 기록하고, 루틴을 관리하며,
            <br />
            나의 성장을 확인하세요.
          </p>
        </section>

        <div className="shrink-0 py-11.5">
          <GoogleLoginButton />
        </div>
      </div>
    </AuthGuard>
  );
};

export default LoginPage;

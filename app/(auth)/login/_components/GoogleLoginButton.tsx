"use client";

import { useState } from "react";
import Image from "next/image";

// Better Auth 인증 클라이언트
import { authClient } from "@lib/auth-client";

const GoogleLoginButton = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        console.error("Google 로그인 중 오류 발생:", error);

        alert("Google 로그인에 실패했습니다.");
      }
    } catch (error) {
      console.error("Google 로그인 중 오류 발생:", error);

      alert("로그인 요청 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      className="relative h-13 w-full rounded-sm border border-[#747775] bg-white px-3.75"
      disabled={isLoading}
      aria-busy={isLoading}
      onClick={handleGoogleLogin}
    >
      <figure className="absolute top-1/2 left-3.75 h-5 w-5 -translate-y-1/2">
        <Image src="/images/icon/google.svg" alt="Google Logo" width="20" height="20" />
      </figure>
      <p className="text-sm leading-none font-semibold">
        <span className="font-medium">Google</span>로 계속하기
      </p>
    </button>
  );
};

export default GoogleLoginButton;

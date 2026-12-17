"use client";

import Image from "next/image";

const GoogleLoginButton = () => {
  const handleGoogleLogin = () => {
    alert("Google 로그인 기능은 아직 구현되지 않았습니다.");
  };

  return (
    <button
      type="button"
      className="relative h-13 w-full rounded-sm border border-[#747775] bg-white px-3.75"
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

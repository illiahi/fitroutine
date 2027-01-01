"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import type { ReactNode } from "react";

interface SubHeaderProps {
  title: string;
  rightContents?: ReactNode;
  onBack?: () => void;
}

const SubHeader = ({ title, rightContents, onBack }: SubHeaderProps) => {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) onBack();
    else {
      router.back();
    }
  };

  return (
    <header className="flex items-center justify-between py-3">
      <button type="button" className="flex items-center" onClick={handleBack}>
        <Image src="/images/icon/arrow_left.svg" alt="뒤로 가기" width={24} height={24} />
        <h1 className="ml-2 text-[1.125rem] leading-none font-extrabold">{title}</h1>
      </button>
      {rightContents}
    </header>
  );
};

export default SubHeader;

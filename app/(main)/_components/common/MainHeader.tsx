import Image from "next/image";
import { requireSession } from "@lib/session";

interface MainHeaderProps {
  title: string;
  description?: string;
}

const MainHeader = async ({ title, description }: MainHeaderProps) => {
  const session = await requireSession();
  const today = new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date());

  return (
    <header className="flex justify-between py-3">
      <div>
        <h1 className="text-[1.375rem] leading-none font-extrabold">{title}</h1>
        <p className="mt-2 text-[0.8125rem] leading-none font-medium text-secondary">
          {description ?? today}
        </p>
      </div>
      <div className="h-11 w-11 rounded-full border border-border bg-white p-0.5">
        <Image
          src={session.user.image ?? "/images/profile/img_default_avatar.png"}
          alt="Profile Image"
          width={38}
          height={38}
          className="rounded-full object-cover"
        />
      </div>
    </header>
  );
};

export default MainHeader;

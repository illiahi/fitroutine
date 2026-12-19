import Image from "next/image";
import { requireSession } from "@/app/_lib/session";

const Header = async () => {
  const session = await requireSession();
  const today = new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date());

  return (
    <header className="flex justify-between px-5 py-3">
      <div>
        <p className="text-[1.375rem] leading-none font-extrabold">안녕하세요!</p>
        <p className="mt-2 text-[0.8125rem] leading-none font-medium text-secondary">{today}</p>
      </div>
      <figure className="h-11 w-11 rounded-full border border-border bg-white p-0.5">
        <Image
          src={session?.user.image ?? "/images/profile/img_default_avatar.png"}
          alt="Profile Image"
          width={38}
          height={38}
          className="rounded-full object-cover"
        />
      </figure>
    </header>
  );
};

export default Header;

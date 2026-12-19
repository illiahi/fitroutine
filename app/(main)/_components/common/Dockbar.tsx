"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { title: "홈", image: "ic_dockbar_home.svg", href: "/" },
  { title: "루틴", image: "ic_dockbar_calendar.svg", href: "/routine" },
  { title: "기록", image: "ic_dockbar_record.svg", href: "/record" },
  { title: "통계", image: "ic_dockbar_chart.svg", href: "/chart" },
  { title: "설정", image: "ic_dockbar_settings.svg", href: "/settings" },
];

const Dockbar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-100 flex h-16 w-full bg-white p-3">
      {menu.map(({ title, image, href }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            className={`flex-1 ${isActive ? "text-text" : "text-tertiary"}`}
          >
            <span
              aria-hidden="true"
              className="mx-auto block h-5.5 w-5.5 bg-current"
              style={{
                maskImage: `url(/images/dockbar/${image})`,
                maskSize: "contain",
                maskPosition: "center",
                maskRepeat: "no-repeat",
              }}
            />
            <p className="mt-1.5 text-center text-[0.6875rem] leading-none font-medium">{title}</p>
          </Link>
        );
      })}
    </nav>
  );
};

export default Dockbar;

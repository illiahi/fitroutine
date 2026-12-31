import Image from "next/image";

const Loading = () => {
  return (
    <div
      role="status"
      className="fixed inset-0 z-[110] grid place-items-center bg-foreground/25 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center gap-4 rounded-card border border-border bg-white px-9 py-6 shadow-xl">
        <div className="relative grid size-16 place-items-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-[3px] border-primary-light border-t-primary border-r-primary motion-safe:animate-spin"
          />
          <Image src="/images/common/logo.svg" alt="" width={40} height={40} />
        </div>
        <p className="text-sm font-bold text-foreground">불러오는 중…</p>
      </div>
    </div>
  );
};

export default Loading;

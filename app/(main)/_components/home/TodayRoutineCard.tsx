import Image from "next/image";

const TodayRoutineCard = () => {
  return (
    <div className="w-full rounded-[20px] bg-foreground p-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-5.5 w-14.25 items-center justify-center rounded-md bg-slate-700 text-[0.6875rem] leading-none font-bold text-primary">
          TODAY
        </span>
        <div className="flex items-center gap-1">
          <span className="relative size-3.5">
            <Image src="/images/icon/ic_home_clock.svg" alt="" fill />
          </span>
          <p className="text-xs leading-none text-tertiary">약 50분 소요</p>
        </div>
      </div>
      <h2 className="text-2xl leading-none font-extrabold text-white">가슴 + 삼두 루틴</h2>
      <p className="mt-2.75 text-sm leading-none text-tertiary">운동 5개 · 총 20세트 진행 예정</p>
      <button
        type="button"
        className="mt-5.5 flex h-13 w-full items-center justify-center gap-2 rounded-[14px] bg-primary"
      >
        <span className="relative size-4.5">
          <Image src="/images/icon/ic_home_start.svg" alt="" fill />
        </span>
        <span className="text-base leading-none font-extrabold">운동 시작</span>
      </button>
    </div>
  );
};

export default TodayRoutineCard;

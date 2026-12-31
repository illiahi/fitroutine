import Image from "next/image";
import CircularProgress from "@components/common/CircularProgress";

const TodayProteinCard = () => {
  return (
    <div className="w-full rounded-card border border-border bg-white p-5">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary-light">
            <span className="relative size-4">
              <Image src="/images/icon/ic_home_nutrition.svg" alt="" fill />
            </span>
          </span>
          <h2 className="text-base leading-none font-extrabold">오늘의 단백질 섭취량</h2>
        </div>
        <button type="button" className="relative size-4.5">
          <Image src="/images/icon/ic_common_arrow_right_gray.svg" alt="" fill />
        </button>
      </div>
      <div className="flex items-center gap-6 px-1">
        <CircularProgress percentage={66} />
        <div>
          <div className="flex items-baseline gap-1">
            <p className="text-[2rem] leading-none font-extrabold">92g</p>
            <p className="text-base leading-none font-semibold text-tertiary"> / 140g</p>
          </div>
          <p className="mt-3.25 text-[0.8125rem] leading-none text-secondary">
            목표 달성까지 <span className="font-bold text-foreground">48g</span> 남았습니다
          </p>
        </div>
      </div>
    </div>
  );
};

export default TodayProteinCard;

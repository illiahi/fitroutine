import Link from "next/link";
import Image from "next/image";

interface RoutineItemProps {
  id: number;
  title: string;
  exerciseCount: number;
  setCounts: number;
  lastWorkoutAt: Date;
}

const RoutineItem = ({ id, title, exerciseCount, setCounts, lastWorkoutAt }: RoutineItemProps) => {
  return (
    <div className="w-full rounded-card border border-border bg-white">
      <Link href={`/routine/${id}`} className="flex items-center justify-between p-5">
        <div>
          <p className="text-[1.0625rem] leading-none font-extrabold">{title}</p>
          <div className="mt-2.75 flex items-baseline">
            <p className="text-[0.8125rem] leading-none font-medium text-secondary">
              {exerciseCount}개 운동 · {setCounts}세트
            </p>
            <p className="ml-3 text-[0.75rem] leading-none font-medium text-tertiary">
              마지막 운동: {lastWorkoutAt.toLocaleDateString()}
            </p>
          </div>
        </div>
        <Image src="/images/icon/arrow_right_gray.svg" alt="arrow-right" width={18} height={18} />
      </Link>
    </div>
  );
};

const RoutineList = () => {
  const tmpData = [
    {
      id: 1,
      title: "가슴 + 삼두",
      exerciseCount: 5,
      setCounts: 18,
      lastWorkoutAt: new Date("2026-12-31"),
    },
    {
      id: 2,
      title: "등 + 이두",
      exerciseCount: 6,
      setCounts: 20,
      lastWorkoutAt: new Date("2026-12-30"),
    },
    {
      id: 3,
      title: "하체",
      exerciseCount: 5,
      setCounts: 22,
      lastWorkoutAt: new Date("2026-12-29"),
    },
    {
      id: 4,
      title: "어깨 + 복근",
      exerciseCount: 6,
      setCounts: 16,
      lastWorkoutAt: new Date("2026-12-28"),
    },
    {
      id: 5,
      title: "전신 운동",
      exerciseCount: 8,
      setCounts: 24,
      lastWorkoutAt: new Date("2026-12-25"),
    },
  ];

  return (
    <div className="flex flex-col gap-3.5">
      {tmpData.map(({ id, ...routineItem }) => {
        return <RoutineItem {...routineItem} id={id} key={id} />;
      })}
    </div>
  );
};

export default RoutineList;

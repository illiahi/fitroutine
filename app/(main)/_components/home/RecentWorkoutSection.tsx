import Image from "next/image";

interface RecentWorkoutItemProps {
  title: string;
  date: string;
  sets: number;
}

const RecentWorkoutItem = ({ title, date, sets }: RecentWorkoutItemProps) => {
  return (
    <li className="flex items-center justify-between py-3.5">
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background-light">
          <span className="relative size-4.5">
            <Image src="/images/icon/dumbbell.svg" alt="" fill />
          </span>
        </span>
        <div>
          <p className="text-[0.9375rem] leading-none font-bold">{title}</p>
          <p className="mt-1.25 text-xs leading-none text-tertiary">{date}</p>
        </div>
      </div>
      <p className="flex h-5.75 w-14.5 shrink-0 items-center justify-center rounded-md bg-background-light text-xs leading-none font-bold text-secondary">
        {sets}세트
      </p>
    </li>
  );
};

const RecentWorkoutSection = () => {
  const tmpData = [
    {
      title: "등 + 이두",
      date: "9월 2일",
      sets: 18,
    },
    {
      title: "하체",
      date: "9월 1일",
      sets: 22,
    },
    {
      title: "어깨",
      date: "8월 31일",
      sets: 16,
    },
  ];

  return (
    <section>
      <h2 className="mb-3.5 text-base font-extrabold">최근 운동 기록</h2>
      <ul className="divide-y divide-border rounded-card border border-border bg-white px-5 py-1.5">
        {tmpData.map((workout, index) => (
          <RecentWorkoutItem {...workout} key={index} />
        ))}
      </ul>
    </section>
  );
};

export default RecentWorkoutSection;

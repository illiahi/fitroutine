import MainHeader from "@main-components/common/MainHeader";
import TodayRoutineCard from "@main-components/home/TodayRoutineCard";
import TodayProteinCard from "@main-components/home/TodayProteinCard";
import RecentWorkoutSection from "@main-components/home/RecentWorkoutSection";
import { connection } from "next/server";

const HomePage = async () => {
  await connection();

  const today = new Intl.DateTimeFormat("ko-KR", {
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "Asia/Seoul",
  }).format(new Date());

  return (
    <>
      <MainHeader title="안녕하세요" description={today} />
      <div className="flex flex-col gap-5 pt-2">
        <TodayRoutineCard />
        <TodayProteinCard />
        <RecentWorkoutSection />
      </div>
    </>
  );
};

export default HomePage;

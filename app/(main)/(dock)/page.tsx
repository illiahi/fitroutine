import MainHeader from "@main-components/common/MainHeader";
import TodayRoutineCard from "@main-components/home/TodayRoutineCard";
import TodayProteinCard from "@main-components/home/TodayProteinCard";
import RecentWorkoutSection from "@main-components/home/RecentWorkoutSection";

const HomePage = () => {
  return (
    <>
      <MainHeader title="안녕하세요" />
      <div className="flex flex-col gap-5 pt-2">
        <TodayRoutineCard />
        <TodayProteinCard />
        <RecentWorkoutSection />
      </div>
    </>
  );
};

export default HomePage;

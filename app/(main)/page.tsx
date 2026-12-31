import AuthGuard from "@components/AuthGuard";
import TodayRoutineCard from "@main-components/home/TodayRoutineCard";
import TodayProteinCard from "@main-components/home/TodayProteinCard";
import RecentWorkoutSection from "@main-components/home/RecentWorkoutSection";

const HomePage = () => {
  return (
    <AuthGuard>
      <div className="flex flex-col gap-5 pt-2 pb-25">
        <TodayRoutineCard />
        <TodayProteinCard />
        <RecentWorkoutSection />
      </div>
    </AuthGuard>
  );
};

export default HomePage;

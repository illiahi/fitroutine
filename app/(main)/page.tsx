import AuthGuard from "@components/AuthGuard";
import TodayRoutineCard from "@main-components/home/TodayRoutineCard";
import TodayProteinCard from "@main-components/home/TodayProteinCard";

const HomePage = () => {
  return (
    <AuthGuard>
      <div className="flex flex-col gap-5 pt-2">
        <TodayRoutineCard />
        <TodayProteinCard />
      </div>
    </AuthGuard>
  );
};

export default HomePage;

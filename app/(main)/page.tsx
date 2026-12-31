import AuthGuard from "@components/AuthGuard";
import TodayRoutineCard from "@main-components/home/TodayRoutineCard";

const HomePage = () => {
  return (
    <AuthGuard>
      <div className="pt-2">
        <TodayRoutineCard />
      </div>
    </AuthGuard>
  );
};

export default HomePage;

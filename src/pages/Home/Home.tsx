import styled from "styled-components";
import WorkoutCard from "@components/Home/WorkoutCard";
import Nutrition from "@components/Home/Nutrition";
import RecentWorkout from "@components/Home/RecentWorkout";

const Home = () => {
  return (
    <div>
      <WorkoutCard />
      <SectionWrapper>
        <Nutrition />
      </SectionWrapper>
      <SectionWrapper>
        <RecentWorkout />
      </SectionWrapper>
    </div>
  );
};

const SectionWrapper = styled.div`
  width: 100%;
  margin-top: 20px;
`;

export default Home;

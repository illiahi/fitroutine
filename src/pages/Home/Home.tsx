import styled from "styled-components";
import WorkoutCard from "@components/Home/WorkoutCard";
import Nutrition from "@components/Home/Nutrition";

const Home = () => {
  return (
    <div>
      <WorkoutCard />
      <NutritionWrapper>
        <Nutrition />
      </NutritionWrapper>
    </div>
  );
};

const NutritionWrapper = styled.div`
  width: 100%;
  margin-top: 20px;
`;

export default Home;

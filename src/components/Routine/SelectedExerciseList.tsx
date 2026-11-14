import styled from "styled-components";

import RoutineItem from "@components/Routine/RoutineItem";

interface Exercise {
  id: number;
  name: string;
}

interface SelectedExerciseListProps {
  exercises: Exercise[];
  count: number;
}

const SelectedExerciseList = ({ exercises, count }: SelectedExerciseListProps) => {
  return (
    <>
      <ExerciseWrapper>
        <ExerciseTitleWrapper>
          <ExerciseTitle>운동 목록</ExerciseTitle>
          <ExerciseCounting>{count}개 운동</ExerciseCounting>
        </ExerciseTitleWrapper>
      </ExerciseWrapper>
      <ExerciseList>
        {exercises.map(({ id, name }, index) => (
          <RoutineItem key={id} id={id} name={name} index={index} />
        ))}
      </ExerciseList>
    </>
  );
};

const ExerciseWrapper = styled.div`
  width: 100%;
  margin-top: 20px;
`;

const ExerciseTitleWrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`;

const ExerciseTitle = styled.p`
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
`;

const ExerciseCounting = styled.p`
  display: inline-block;
  font-size: 13px;
  font-weight: bold;
  border-radius: 30px;
  background: ${({ theme }) => theme.colors.primaryLight};
  padding: 8px 12px 7px;
`;

const ExerciseList = styled.div`
  width: 100%;
  margin-top: 12px;

  & > * + * {
    margin-top: 12px;
  }
`;

export default SelectedExerciseList;

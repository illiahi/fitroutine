import styled from "styled-components";
import ExerciseItem from "./ExerciseItem";

import type { ExercisesProps } from "@type/exercises";

interface ExerciseListProps {
  exercises: ExercisesProps[];
  selected: number[];
  setSelected: (id: number) => void;
}

const ExerciseList = ({ exercises, selected, setSelected }: ExerciseListProps) => {
  return (
    <Wrapper>
      <TitleWrapper>
        <Title>전체 {exercises.length}개 운동</Title>
        <Sub>체크해서 루틴에 추가하세요</Sub>
      </TitleWrapper>
      <List>
        {exercises.map(({ id, name, equipmentName, targetMuscles }) => {
          return (
            <ExerciseItem
              key={id}
              id={id}
              name={name}
              equipmentName={equipmentName}
              targetMuscles={targetMuscles}
              selected={selected}
              setSelected={setSelected}
            />
          );
        })}
      </List>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  margin-top: 7px;
`;

const TitleWrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 13px;
`;

const Title = styled.p`
  font-size: 14px;
  font-weight: 800;
  line-height: 1;
`;

const Sub = styled.p`
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  color: #64748b;
`;

const List = styled.div`
  width: 100%;
  font-size: 0;

  & > * + * {
    margin-top: 12px;
  }
`;

export default ExerciseList;

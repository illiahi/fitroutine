import { useLayoutEffect } from "react";
import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";
import { useBottomAction } from "@contexts/BottomActionContext";
import { useRoutineStore } from "@store/useRoutineStore";

import RoutineNameField from "@components/Routine/RoutineNameField";
import SelectedExerciseList from "@components/Routine/SelectedExerciseList";
import AddExerciseLink from "@components/Routine/AddExerciseLink";

import exercises from "@data/exercises.json";

const Create = () => {
  const { setHeader } = useHeader();
  const { setBottomAction } = useBottomAction();
  const selectedIds = useRoutineStore((state) => state.exerciseIds);
  const selectedExercises = exercises.filter(({ id }) => selectedIds.includes(id));

  useLayoutEffect(() => {
    setHeader({ title: "루틴 만들기", subTitle: "" });
    setBottomAction({
      text: "루틴 저장",
      disabled: false,
      onClick: () => {},
    });
  }, []);

  return (
    <Wrapper>
      <RoutineNameField />
      <SelectedExerciseList exercises={selectedExercises} count={selectedIds.length} />
      <AddExerciseLink />
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  font-size: 0;
`;

export default Create;

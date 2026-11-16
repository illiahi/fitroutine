import { useLayoutEffect, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";
import { useBottomAction } from "@contexts/BottomActionContext";
import { useRoutineStore } from "@store/useRoutineStore";

import { addRoutine } from "@database/services/routineDB";
import { addExercise } from "@database/services/exerciseDB";
import { addExerciseSet } from "@database/services/exerciseSetDB";

import RoutineNameField from "@components/Routine/RoutineNameField";
import SelectedExerciseList from "@components/Routine/SelectedExerciseList";
import AddExerciseLink from "@components/Routine/AddExerciseLink";

import exercises from "@data/exercises.json";

const Create = () => {
  const navigate = useNavigate();
  const { setHeader } = useHeader();
  const { setBottomAction } = useBottomAction();
  const { routineName, exerciseRoutines, clearRoutineName, clearExerciseSets } = useRoutineStore(
    (state) => state
  );
  const selectedExercises = exercises.filter(({ id }) =>
    exerciseRoutines.map(({ exerciseId }) => exerciseId).includes(id)
  );

  const handleSave = useCallback(async () => {
    const hasEmptySet = exerciseRoutines.some((exercise) =>
      exercise.sets.some((set) => set.weight === undefined || set.reps === undefined)
    );

    if (!routineName) {
      alert("루틴 이름을 작성해 주세요.");
    } else if (exerciseRoutines.length <= 0) {
      alert("운동을 추가해 주세요.");
    } else if (hasEmptySet) {
      alert("무게와 횟수를 모두 입력해 주세요.");
    } else {
      const id = await addRoutine(routineName);

      for (const [index, item] of exerciseRoutines.entries()) {
        const exerciseId = await addExercise(id, item.exerciseId, index + 1);

        for (const [setIndex, set] of item.sets.entries()) {
          await addExerciseSet(exerciseId, setIndex + 1, set.weight as number, set.reps as number);
        }
      }

      alert("루틴 저장이 완료되었습니다.");

      clearRoutineName();
      clearExerciseSets();
      navigate("/routine");
    }
  }, [routineName, exerciseRoutines]);

  useLayoutEffect(() => {
    setHeader({ title: "루틴 만들기", subTitle: "", backLink: "/routine" });
  }, []);

  useEffect(() => {
    setBottomAction({
      text: "루틴 저장",
      disabled: false,
      onClick: handleSave,
    });

    return () => setBottomAction(null);
  }, [handleSave]);

  return (
    <Wrapper>
      <RoutineNameField />
      <SelectedExerciseList exercises={selectedExercises} count={exerciseRoutines.length} />
      <AddExerciseLink />
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  font-size: 0;
`;

export default Create;

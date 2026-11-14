import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";
import { useBottomAction } from "@contexts/BottomActionContext";
import { useRoutineStore } from "@store/useRoutineStore";

import Search from "@components/Exercise/Search";
import Categories from "@components/Exercise/Categories";
import ExerciseList from "@components/Exercise/ExerciseList";

import exercises from "@data/exercises.json";

const Add = () => {
  const navigate = useNavigate();

  const selectedExerciseIds = useRoutineStore((state) => state.exerciseIds);
  const setExercise = useRoutineStore((state) => state.setExercise);
  const setExerciseSets = useRoutineStore((state) => state.setExerciseSets);

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("ALL");
  const [selected, setSelected] = useState<number[]>(selectedExerciseIds);

  const { setHeader } = useHeader();
  const { setBottomAction } = useBottomAction();

  const exercisesFilter = useMemo(() => {
    return exercises.filter((item) => {
      if (category === "ALL") return item.name.includes(keyword);

      return item.category === category && item.name.includes(keyword);
    });
  }, [keyword, category]);

  const handleToggleSelect = (id: number) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  useEffect(() => {
    setHeader({ title: "운동 추가", label: `${selected.length}개 선택` });
    setBottomAction({
      text: "선택한 운동 추가",
      disabled: false,
      onClick: () => {
        selected.map((id) => {
          setExerciseSets(id, [{}]);
        });

        setExercise(selected);
        navigate("/routine/create");
      },
    });
  }, [selected]);

  return (
    <Wrapper>
      <Search keyword={keyword} onChange={(e) => setKeyword(e.target.value)} />
      <Categories category={category} onCategoryChange={setCategory} />
      <ExerciseList
        exercises={exercisesFilter}
        selected={selected}
        setSelected={handleToggleSelect}
      />
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  font-size: 0;
`;

export default Add;

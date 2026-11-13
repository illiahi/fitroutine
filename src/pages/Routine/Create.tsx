import { useLayoutEffect } from "react";
import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";
import { useBottomAction } from "@contexts/BottomActionContext";
import { useRoutineStore } from "@store/useRoutineStore";

import RoutineItem from "@components/Routine/RoutineItem";

import PlusIc from "@images/common/ic_common_plus.svg";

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
      <InputBox>
        <InputTitle>루틴 이름</InputTitle>
        <Input type="text" name="name" />
      </InputBox>
      <ExerciseWrapper>
        <ExerciseTitleWrapper>
          <ExerciseTitle>운동 목록</ExerciseTitle>
          <ExerciseCounting>{selectedIds.length}개 운동</ExerciseCounting>
        </ExerciseTitleWrapper>
      </ExerciseWrapper>
      <ExerciseList>
        {selectedExercises.map(({ id, name }, index) => {
          return <RoutineItem key={index} id={id} name={name} />;
        })}
      </ExerciseList>
      <AddExerciseBtn type="button">
        <AddExerciseBtnPrefix>
          <AddExerciseBtnPrefixIcon src={PlusIc} />
        </AddExerciseBtnPrefix>
        <AddExerciseBtnTitle>운동 추가</AddExerciseBtnTitle>
      </AddExerciseBtn>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  font-size: 0;
`;

const InputBox = styled.div`
  width: 100%;
  border-radius: 16px;
  background: #fff;
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 16px 18px;
`;

const InputTitle = styled.p`
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
`;

const Input = styled.input`
  width: 100%;
  height: 33px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 10px;
  margin-top: 10px;
  outline: none;
`;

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
`;

const AddExerciseBtn = styled.button`
  display: flex;
  width: 100%;
  height: 48px;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  background: #fff;
  margin-top: 12px;
`;

const AddExerciseBtnPrefix = styled.figure`
  position: relative;
  width: 16px;
  height: 16px;
  margin-right: 6px;
`;

const AddExerciseBtnPrefixIcon = styled.img`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 10px;
  height: 10px;
`;

const AddExerciseBtnTitle = styled.p`
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
  color: #475569;
`;

export default Create;

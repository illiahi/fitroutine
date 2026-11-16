import { useState, useMemo } from "react";
import styled from "styled-components";
import { useRoutineStore } from "@store/useRoutineStore";

import type { ExerciseSetProps } from "@type/exercises";

import MoveIc from "@images/routine/ic_routine_move.svg";
import RemoveIc from "@images/routine/ic_routine_remove.svg";
import DetailIc from "@images/routine/ic_routine_detail.svg";

interface RoutineItemProps {
  id: number;
  name: string;
  index: number;
}

const RoutineItem = ({ id, name, index }: RoutineItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { exerciseRoutines, setExerciseSets, updateExercises } = useRoutineStore((state) => state);
  const sets = exerciseRoutines.find(({ exerciseId }) => exerciseId === id)?.sets ?? [];
  const summary = useMemo(() => {
    const weights = sets.map(({ weight }) => weight ?? 0);
    const reps = sets.map(({ reps }) => reps ?? 0);

    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);

    const minReps = Math.min(...reps);
    const maxReps = Math.max(...reps);

    return [
      `${sets.length}세트`,
      minWeight === maxWeight ? `${minWeight}kg` : `${minWeight}~${maxWeight}kg`,
      minReps === maxReps ? `${minReps}회` : `${minReps}~${maxReps}회`,
    ];
  }, [sets]);

  const handleAddSet = () => {
    const newSets = [...sets, {}];

    setExerciseSets(id, newSets);
  };

  const handleRemoveExercise = () => {
    const newData = exerciseRoutines.filter(({ exerciseId }) => exerciseId !== id);

    updateExercises(newData);
  };

  const handleChangeEvent = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: keyof ExerciseSetProps,
    index: number
  ) => {
    const value = Number(e.target.value);
    const updatedSets = sets.map((item, i) => (i === index ? { ...item, [type]: value } : item));

    setExerciseSets(id, updatedSets);
  };

  return (
    <Item data-open={isOpen}>
      <ItemHeader>
        <IndexText>{String(index + 1).padStart(2, "0")}</IndexText>
        <TextWrapper>
          <Title>{name}</Title>
          <SetText>{summary.join(" · ")}</SetText>
        </TextWrapper>
        <IconWrapper>
          <IconBtn type="button">
            <IconMove src={MoveIc} />
          </IconBtn>
          <IconBtn type="button" onClick={handleRemoveExercise}>
            <IconRemove src={RemoveIc} />
          </IconBtn>
          <IconBtn type="button" onClick={() => setIsOpen((prev) => !prev)}>
            <IconDetail src={DetailIc} />
          </IconBtn>
        </IconWrapper>
      </ItemHeader>
      <ItemContent>
        <ItemContentHead>
          <ItemContentHeadCell>세트</ItemContentHeadCell>
          <ItemContentHeadCell>무게</ItemContentHeadCell>
          <ItemContentHeadCell>횟수</ItemContentHeadCell>
        </ItemContentHead>
        <ContentList>
          {sets.map((item, index) => {
            return (
              <ContentItem key={index}>
                <ContentSetTitle>{index + 1}세트</ContentSetTitle>
                <ContentInputWrapper data-suffix="kg">
                  <ContentInput
                    type="number"
                    name="kg"
                    defaultValue={item?.weight ?? ""}
                    onChange={(e) => handleChangeEvent(e, "weight", index)}
                  />
                </ContentInputWrapper>
                <ContentInputWrapper data-suffix="회">
                  <ContentInput
                    type="number"
                    name="counting"
                    defaultValue={item?.reps ?? ""}
                    onChange={(e) => handleChangeEvent(e, "reps", index)}
                  />
                </ContentInputWrapper>
              </ContentItem>
            );
          })}
        </ContentList>
        <AddContentBtn type="button" onClick={handleAddSet}>
          + 세트 추가
        </AddContentBtn>
      </ItemContent>
    </Item>
  );
};

const Item = styled.div`
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  background: #fff;
  padding: 15px 20px 14px;
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.051);
`;

const ItemHeader = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  font-size: 0;
`;

const ItemContent = styled.div`
  display: none;
  width: 100%;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 12px 0 16px;
  margin-top: 12px;

  [data-open="true"] & {
    display: block;
  }
`;

const ItemContentHead = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 0 12px;
`;

const ItemContentHeadCell = styled.p`
  display: inline-block;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  color: #64748b;
  flex: 0 1 120px;

  &:first-child {
    flex: 0 0 46px;
  }
`;

const ContentList = styled.div`
  width: 100%;
  padding-top: 7px;
`;

const ContentItem = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  margin-top: 8px;
  gap: 0 12px;
`;

const ContentSetTitle = styled.p`
  font-size: 13px;
  font-weight: bold;
  line-height: 1;
  color: #textSecondary;
  flex: 0 0 46px;
`;

const ContentInputWrapper = styled.div`
  position: relative;
  width: 120px;
  height: 44px;

  &::before {
    content: attr(data-suffix);
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    color: #64748b;
  }
`;

const ContentInput = styled.input`
  width: 100%;
  height: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  padding: 0 28px 0 12px;
`;

const AddContentBtn = styled.button`
  width: 100%;
  height: 44px;
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
  text-align: center;
  color: #475569;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: #fff;
  margin-top: 12px;
`;

const IndexText = styled.p`
  display: flex;
  width: 28px;
  height: 28px;
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textSecondary};
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.backgroundLight};
  flex: 0 0 auto;
`;

const TextWrapper = styled.div`
  width: 100%;
  margin-left: 12px;
  flex: 0 1 auto;
`;

const Title = styled.p`
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
`;

const SetText = styled.p`
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 9px;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 0px 10px;
`;

const IconBtn = styled.button`
  width: 16px;
  height: 16px;
`;

const IconMove = styled.img`
  width: 10px;
  height: 8px;
`;

const IconRemove = styled.img`
  width: 16px;
  height: 16px;
`;

const IconDetail = styled.img`
  width: 7px;
  height: 10px;
  transform: rotateZ(90deg);

  [data-open="true"] & {
    transform: rotateZ(-90deg);
  }
`;

export default RoutineItem;

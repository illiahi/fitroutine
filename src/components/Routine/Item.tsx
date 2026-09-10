import styled from "styled-components";
import { differenceInCalendarDays, format } from "date-fns";
import { Link } from "react-router-dom";

import ArrowRightIc from "@images/common/ic_common_arrow_right_gray.svg";

interface ItemProps {
  id: number;
  title: string;
  exerciseCount: number;
  totalSets: number;
  lastWorkoutDate: string;
}

const Item = ({ item }: { item: ItemProps }) => {
  const { id, title, exerciseCount, totalSets, lastWorkoutDate } = item;
  const getRelativeDate = () => {
    const targetDate = new Date(lastWorkoutDate);
    const today = new Date();
    const diff = differenceInCalendarDays(today, targetDate);

    if (diff === 0) return "오늘";
    if (diff === 1) return "어제";
    if (diff < 7) return `${diff}일 전`;

    return format(targetDate, "yyyy.MM.dd");
  };

  return (
    <ItemWrapper>
      <ItemContents to={`/routes/${id}`}>
        <InnerLeft>
          <Title>{title}</Title>
          <SubTextGroup>
            <ExerciseCnt>
              {exerciseCount}개 운동 · {totalSets}세트
            </ExerciseCnt>
            <WorkoutDate>마지막 운동: {getRelativeDate()}</WorkoutDate>
          </SubTextGroup>
        </InnerLeft>
        <ArrowWrapper>
          <ArrowImg src={ArrowRightIc} title="arrow" />
        </ArrowWrapper>
      </ItemContents>
    </ItemWrapper>
  );
};

const ItemWrapper = styled.div`
  width: 100%;
  font-size: 0;

  & + & {
    margin-top: 14px;
  }
`;

const ItemContents = styled(Link)`
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: space-between;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  background: #fff;
  padding: 20px;
`;

const InnerLeft = styled.div`
  font-size: 0;
`;

const Title = styled.p`
  font-size: 17px;
  font-weight: 800;
  margin-bottom: 7px;
`;

const SubTextGroup = styled.div`
  display: flex;
  align-items: center;
  font-size: 0;
`;

const ExerciseCnt = styled.p`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const WorkoutDate = styled.p`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textTertiary};
  margin-left: 12px;
`;

const ArrowWrapper = styled.figure`
  width: 18px;
  height: 18px;
  font-size: 0;
`;

const ArrowImg = styled.img`
  width: 100%;
  height: 100%;
`;

export default Item;

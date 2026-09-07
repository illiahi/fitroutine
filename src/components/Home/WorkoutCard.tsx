import styled from "styled-components";

import ClockIc from "@assets/images/home/ic_home_clock.svg";
import StartIc from "@assets/images/home/ic_home_start.svg";

const WorkoutCard = () => {
  return (
    <CardWrapper>
      <BadgeWrapper>
        <Badge>TODAY</Badge>
        <TimeWrapper>
          <TimeImgWrapper>
            <TimeImg src={ClockIc} />
          </TimeImgWrapper>
          <TimeText>약 50분 소요</TimeText>
        </TimeWrapper>
      </BadgeWrapper>
      <RoutineWrapper>
        <RoutineTitle>가슴 + 삼두 루틴</RoutineTitle>
        <RoutineSubTitle>운동 5개 · 총 20세트 진행 예정</RoutineSubTitle>
      </RoutineWrapper>
      <RoutineStartBtn type="button">
        <RoutineStartBtnIc>
          <RoutineStartBtnIcImg src={StartIc} />
        </RoutineStartBtnIc>
        <RoutineStartBtnTitle>운동 시작</RoutineStartBtnTitle>
      </RoutineStartBtn>
    </CardWrapper>
  );
};

const CardWrapper = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.colors.text};
  border-radius: 20px;
  padding: 24px;
`;

const BadgeWrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`;

const Badge = styled.p`
  display: flex;
  width: 57px;
  height: 22px;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.primary};
  background: #334155;
  border-radius: 6px;
`;

const TimeWrapper = styled.div`
  display: flex;
  align-items: center;
`;

const TimeImgWrapper = styled.figure`
  width: 14px;
  height: 14px;
  font-size: 0;
  margin-right: 4px;
`;

const TimeImg = styled.img`
  width: 100%;
  height: 100%;
`;

const TimeText = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textTertiary};
  line-height: 1;
  margin-top: 1px;
`;

const RoutineWrapper = styled.div`
  width: 100%;
  margin-top: 20px;
`;

const RoutineTitle = styled.p`
  display: inline-block;
  width: 100%;
  font-size: 24px;
  font-weight: 800;
  color: #fff;
`;

const RoutineSubTitle = styled.p`
  display: inline-block;
  font-size: 14px;
  margin-top: 6px;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const RoutineStartBtn = styled.button`
  display: flex;
  width: 100%;
  height: 52px;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.primary};
  margin-top: 20px;
`;

const RoutineStartBtnIc = styled.figure`
  width: 18px;
  height: 18px;
  margin-right: 8px;
  font-size: 0;
`;

const RoutineStartBtnIcImg = styled.img`
  width: 100%;
  height: 100%;
`;

const RoutineStartBtnTitle = styled.p`
  font-size: 16px;
  font-weight: 800;
  line-height: 1;
  margin-top: 3px;
`;

export default WorkoutCard;

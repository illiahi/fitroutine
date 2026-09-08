import styled from "styled-components";
import { Link } from "react-router-dom";

import ArrowRightIc from "@assets/images/common/ic_common_arrow_right_gray.svg";
import NutritionIc from "@assets/images/home/ic_home_nutrition.svg";

const Nutrition = () => {
  const goal = 140;
  const now = 92;

  return (
    <NutritionWrapper>
      <NutritionContents to="/">
        <TitleWrapper>
          <TitleTextWrapper>
            <TitleTextIconWrapper>
              <TitleTextIcon src={NutritionIc} />
            </TitleTextIconWrapper>
            <TitleText>오늘의 단백질 섭취량</TitleText>
          </TitleTextWrapper>
          <TitleArrowWrapper>
            <TitleArrowIc src={ArrowRightIc} />
          </TitleArrowWrapper>
        </TitleWrapper>
        <ProgressWrapper>
          <ProgressBarWrapper progress={(now / goal) * 100}>
            <ProgressBarText>{Math.round((now / goal) * 100)}%</ProgressBarText>
          </ProgressBarWrapper>
          <ProgressDetail>
            <ProgressNutrition>
              {now}g <ProgressNutritionGray> / {goal}g</ProgressNutritionGray>
            </ProgressNutrition>
            <ProgressNutritionStatus>
              목표 달성까지 <span className="bold">{goal - now}g</span> 남았습니다
            </ProgressNutritionStatus>
          </ProgressDetail>
        </ProgressWrapper>
      </NutritionContents>
    </NutritionWrapper>
  );
};

const NutritionWrapper = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const NutritionContents = styled(Link)`
  display: inline-block;
  width: 100%;
  height: 100%;
  padding: 20px;
`;

const TitleWrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`;

const TitleTextWrapper = styled.div`
  display: flex;
  align-items: center;
  font-size: 0;
`;

const TitleTextIconWrapper = styled.figure`
  position: relative;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primaryLight};
  margin-right: 8px;
`;

const TitleTextIcon = styled.img`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 16px;
  height: 16px;
`;

const TitleText = styled.p`
  font-size: 16px;
  font-weight: 800;
  line-height: 1;
`;

const TitleArrowWrapper = styled.figure`
  width: 18px;
  height: 18px;
`;

const TitleArrowIc = styled.img`
  width: 100%;
  height: 100%;
`;

const ProgressWrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  margin-top: 16px;
`;

const ProgressBarWrapper = styled.div<{ progress: number }>`
  position: relative;
  display: flex;
  width: 72px;
  height: 72px;
  align-items: center;
  justify-content: center;
  margin: 4px 24px 4px 4px;
  border-radius: 50%;
  background: ${({ progress }) =>
    `conic-gradient(
      #8BC32A 0deg,
      #8BC32A ${progress * 3.6}deg,
      #E2E8F0 ${progress * 3.6}deg,
      #E2E8F0 360deg
    )`};

  &::before {
    content: "";
    position: absolute;
    width: 63px;
    height: 63px;
    background: white;
    border-radius: 50%;
  }
`;

const ProgressBarText = styled.p`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-size: 15px;
  font-weight: bold;
`;

const ProgressDetail = styled.div`
  font-size: 0;
`;

const ProgressNutrition = styled.p`
  font-size: 32px;
  font-weight: 800;
`;
const ProgressNutritionGray = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const ProgressNutritionStatus = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 8px;

  span.bold {
    font-size: inherit;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.text};
  }
`;

export default Nutrition;

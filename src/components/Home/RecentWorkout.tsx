import styled from "styled-components";
import { Link } from "react-router-dom";
import { format } from "date-fns";

import DumbellIc from "@images/home/ic_home_dumbell.svg";

const RecentWorkout = () => {
  const tempData = [
    {
      title: "등 + 이두",
      date: "2026-09-02",
      setCnt: 18,
    },
    {
      title: "하체",
      date: "2026-09-01",
      setCnt: 22,
    },
    {
      title: "어깨",
      date: "2026-08-31",
      setCnt: 16,
    },
  ];

  return (
    <div>
      <Title>최근 운동 기록</Title>
      <ListBox>
        {tempData.map(({ title, date, setCnt }, key) => {
          return (
            <Item key={key}>
              <ItemLink to="/">
                <ItemLeft>
                  <ItemIconWrapper>
                    <ItemIcon src={DumbellIc} title="Dumbell" />
                  </ItemIconWrapper>
                  <ItemTitleWrapper>
                    <ItemTitle>{title}</ItemTitle>
                    <ItemDate>{format(date, "MM월 dd일")}</ItemDate>
                  </ItemTitleWrapper>
                </ItemLeft>
                <SetBadgeWrapper>
                  <SetBadge>{setCnt}세트</SetBadge>
                </SetBadgeWrapper>
              </ItemLink>
            </Item>
          );
        })}
      </ListBox>
    </div>
  );
};

const Title = styled.p`
  font-size: 16px;
  font-weight: 800;
  margin-bottom: 12px;
`;

const ListBox = styled.div`
  width: 100%;
  border-radius: 20px;
  background: #fff;
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 6px 20px;
`;

const Item = styled.div`
  width: 100%;
  padding: 14px 0;

  & + & {
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const ItemLink = styled(Link)`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
`;

const ItemLeft = styled.div`
  display: flex;
  align-items: center;
`;

const ItemIconWrapper = styled.figure`
  position: relative;
  width: 36px;
  height: 36px;
  margin-right: 12px;
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.backgroundLight};
`;

const ItemIcon = styled.img`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 18px;
  height: 18px;
`;

const ItemTitleWrapper = styled.div`
  font-size: 0;
`;

const ItemTitle = styled.p`
  font-size: 15px;
  font-weight: bold;
  margin-bottom: 2px;
`;

const ItemDate = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const SetBadgeWrapper = styled.div`
  display: flex;
  width: 58px;
  height: 23px;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.backgroundLight};
`;

const SetBadge = styled.p`
  font-size: 12px;
  font-weight: bold;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export default RecentWorkout;

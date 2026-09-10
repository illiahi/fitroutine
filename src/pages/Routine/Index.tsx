import styled from "styled-components";
import Item from "@components/Routine/Item";
import PrimaryBtn from "@/components/Common/PrimaryBtn";

const Index = () => {
  const tmpData = [
    {
      id: 1,
      title: "가슴 + 삼두",
      exerciseCount: 5,
      totalSets: 18,
      lastWorkoutDate: "2026-09-10",
    },
    {
      id: 2,
      title: "등 + 이두",
      exerciseCount: 6,
      totalSets: 20,
      lastWorkoutDate: "2026-09-08",
    },
    {
      id: 3,
      title: "하체",
      exerciseCount: 5,
      totalSets: 22,
      lastWorkoutDate: "2026-09-07",
    },
    {
      id: 4,
      title: "어깨 + 팔",
      exerciseCount: 6,
      totalSets: 16,
      lastWorkoutDate: "2026-09-06",
    },
  ];

  return (
    <>
      <Box>
        {tmpData.map((item) => {
          return <Item item={item} key={item.id} />;
        })}
      </Box>
      <BtnWrapper>
        <PrimaryBtn title="+ 루틴 만들기" event={() => {}} />
      </BtnWrapper>
    </>
  );
};

const Box = styled.div`
  width: 100%;
  font-size: 0;
  padding-bottom: 74px;
`;

const BtnWrapper = styled.div`
  position: fixed;
  left: 0;
  bottom: 64px;
  width: 100%;
  padding: 12px 20px;
  background: ${({ theme }) => theme.colors.background};
  z-index: 10;
`;

export default Index;

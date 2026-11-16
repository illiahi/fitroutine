import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import Item from "@components/Routine/Item";
import PrimaryBtn from "@/components/Common/PrimaryBtn";

import type { RoutineItemProps } from "@type/routine";

import { getRoutineList } from "@utils/routineService";

const Index = () => {
  const navigate = useNavigate();
  const [routines, setRoutines] = useState<RoutineItemProps[]>([]);

  useEffect(() => {
    const fetchRoutines = async () => {
      const data = await getRoutineList();

      setRoutines(data);
    };

    fetchRoutines();
  }, []);

  return (
    <>
      <Box>
        {routines.map((item: RoutineItemProps) => {
          return <Item item={item} key={item.id} />;
        })}
      </Box>
      <BtnWrapper>
        <PrimaryBtn title="+ 루틴 만들기" event={() => navigate("/routine/create")} />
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

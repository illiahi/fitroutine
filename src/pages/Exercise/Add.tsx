import { useLayoutEffect, useState } from "react";
import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";
import { useBottomAction } from "@contexts/BottomActionContext";

import Search from "@components/Exercise/Search";
import Categories from "@components/Exercise/Categories";

// import exercises from "@data/exercises.json";

const Add = () => {
  const { setHeader } = useHeader();
  const { setBottomAction } = useBottomAction();

  useLayoutEffect(() => {
    setHeader({ title: "운동 추가", label: "0개 선택" });
    setBottomAction({
      text: "선택한 운동 추가",
      disabled: false,
      onClick: () => {},
    });
  }, []);

  return (
    <Wrapper>
      <Search />
      <Categories />
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  font-size: 0;
`;

export default Add;

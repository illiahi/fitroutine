import styled from "styled-components";
import { Outlet } from "react-router-dom";
import HeaderProvider from "@contexts/HeaderContext";
import BackHeader from "@components/Common/BackHeader";
import DockBar from "@components/Common/Dockbar";

const SubLayout = () => {
  return (
    <>
      <Main>
        <HeaderProvider>
          <BackHeader />
          <Outlet />
        </HeaderProvider>
      </Main>
      <DockBar />
    </>
  );
};

const Main = styled.main`
  width: 100%;
  min-height: 100vh;
  padding-bottom: 64px;
`;

export default SubLayout;

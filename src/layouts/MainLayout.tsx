import styled from "styled-components";
import { Outlet } from "react-router-dom";
import HeaderProvider from "@contexts/HeaderContext";
import Header from "@components/Common/Header";
import DockBar from "@components/Common/Dockbar";

const MainLayout = () => {
  return (
    <>
      <Main>
        <HeaderProvider>
          <Header />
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

export default MainLayout;

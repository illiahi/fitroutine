import styled from "styled-components";
import { Outlet } from "react-router-dom";
import HeaderProvider from "@contexts/HeaderContext";
import BottomActionProvider from "@contexts/BottomActionContext";
import BackHeader from "@components/Common/BackHeader";
import BottomAction from "@components/Common/BottomAction";

interface BottomActionLayoutProps {
  children?: React.ReactNode;
}

const BottomActionLayout = ({ children }: BottomActionLayoutProps) => {
  return (
    <>
      <Main>
        <BottomActionProvider>
          <HeaderProvider>
            <BackHeader />
            {children ?? <Outlet />}
          </HeaderProvider>
          <BottomAction />
        </BottomActionProvider>
      </Main>
    </>
  );
};

const Main = styled.main`
  width: 100%;
  min-height: 100vh;
  padding-bottom: 112px;
`;

export default BottomActionLayout;

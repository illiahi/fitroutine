import { Outlet } from "react-router-dom";
import DockBar from "@components/Common/Dockbar";

const MainLayout = () => {
  return (
    <>
      <main>
        <Outlet />
      </main>
      <DockBar />
    </>
  );
};

export default MainLayout;

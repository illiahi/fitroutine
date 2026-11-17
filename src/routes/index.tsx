import { Routes, Route } from "react-router-dom";

import MainLayout from "@layouts/MainLayout";
import SubLayout from "@layouts/SubLayout";
import BottomActionLayout from "@layouts/BottomActionLayout";

import Home from "@pages/Home/Home";

import Routine from "@pages/Routine/Index";
import RoutineCreate from "@pages/Routine/Create";
import Add from "@pages/Exercise/Add";
import RoutineDetail from "@pages/Routine/RoutineDetail";

export default function AppRoutes() {
  return (
    <Routes>
      {/* DockBar가 있는 페이지 */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/routine" element={<Routine />} />
      </Route>

      <Route element={<BottomActionLayout />}>
        <Route path="/routine/create" element={<RoutineCreate />} />
        <Route path="/exercise/add" element={<Add />} />
        <Route path="/routine/:id" element={<RoutineDetail />} />
      </Route>
    </Routes>
  );
}

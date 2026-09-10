import { Routes, Route } from "react-router-dom";

import MainLayout from "@layouts/MainLayout";
import Home from "@pages/Home/Home";
import Routine from "@pages/Routine/Index";

export default function AppRoutes() {
  return (
    <Routes>
      {/* DockBar가 있는 페이지 */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/routine" element={<Routine />} />
      </Route>
    </Routes>
  );
}

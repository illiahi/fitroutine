import styled from "styled-components";
import AppRoutes from "@/routes";
import Dockbar from "@components/Common/Dockbar";

export default function App() {
  return (
    <Wrapper>
      <AppRoutes />
      <Dockbar />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
  min-height: 100vh;
  padding: 12px 20px 64px;
`;

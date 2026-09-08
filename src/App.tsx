import styled from "styled-components";
import AppRoutes from "@/routes";

export default function App() {
  return (
    <Wrapper>
      <AppRoutes />
    </Wrapper>
  );
}

const Wrapper = styled.div`
  width: 100%;
  padding: 0 20px;
`;

import { useState, useEffect } from "react";
import styled from "styled-components";
import AppRoutes from "@/routes";
import initializeDB from "@database/initialize";

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        await initializeDB();
        setIsReady(true);
      } catch (error) {
        console.error("DB 초기화 실패", error);
      }
    };

    init();
  }, []);

  if (!isReady) {
    return <div>Loading...</div>;
  }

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

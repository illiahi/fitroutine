import styled from "styled-components";
import { useRoutineStore } from "@store/useRoutineStore";

const RoutineNameField = () => {
  const { routineName, setRoutineName } = useRoutineStore((state) => state);

  return (
    <InputBox>
      <InputTitle>루틴 이름</InputTitle>
      <Input
        type="text"
        name="name"
        defaultValue={routineName}
        onChange={(e) => setRoutineName(e.target.value)}
      />
    </InputBox>
  );
};

const InputBox = styled.div`
  width: 100%;
  border-radius: 16px;
  background: #fff;
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 16px 18px;
`;

const InputTitle = styled.p`
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
`;

const Input = styled.input`
  width: 100%;
  height: 33px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 10px;
  margin-top: 10px;
  outline: none;
`;

export default RoutineNameField;

import { Link } from "react-router-dom";
import styled from "styled-components";

import PlusIc from "@images/common/ic_common_plus.svg";

interface AddExerciseLinkProps {
  clickEvent: () => void;
}

const AddExerciseLink = ({ clickEvent }: AddExerciseLinkProps) => {
  return (
    <AddExerciseBtn type="button" onClick={clickEvent}>
      <AddExerciseBtnPrefix>
        <AddExerciseBtnPrefixIcon src={PlusIc} />
      </AddExerciseBtnPrefix>
      <AddExerciseBtnTitle>운동 추가</AddExerciseBtnTitle>
    </AddExerciseBtn>
  );
};

const AddExerciseBtn = styled.button`
  display: flex;
  width: 100%;
  height: 48px;
  align-items: center;
  justify-content: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  background: #fff;
  margin-top: 12px;
`;

const AddExerciseBtnPrefix = styled.figure`
  position: relative;
  width: 16px;
  height: 16px;
  margin-right: 6px;
`;

const AddExerciseBtnPrefixIcon = styled.img`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 10px;
  height: 10px;
`;

const AddExerciseBtnTitle = styled.p`
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
  color: #475569;
`;

export default AddExerciseLink;

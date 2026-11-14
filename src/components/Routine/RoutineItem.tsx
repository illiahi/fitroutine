import styled from "styled-components";

import MoveIc from "@images/routine/ic_routine_move.svg";
import RemoveIc from "@images/routine/ic_routine_remove.svg";
import DetailIc from "@images/routine/ic_routine_detail.svg";

interface RoutineItemProps {
  id: number;
  name: string;
  index: number;
}

const RoutineItem = ({ id, name, index }: RoutineItemProps) => {
  return (
    <Item>
      <IndexText>{String(index + 1).padStart(2, "0")}</IndexText>
      <TextWrapper>
        <Title>{name}</Title>
        <SetText>3세트 · 60kg · 8~10회</SetText>
      </TextWrapper>
      <IconWrapper>
        <IconBtn type="button">
          <IconMove src={MoveIc} />
        </IconBtn>
        <IconBtn type="button">
          <IconRemove src={RemoveIc} />
        </IconBtn>
        <IconBtn type="button">
          <IconDetail src={DetailIc} />
        </IconBtn>
      </IconWrapper>
    </Item>
  );
};

const Item = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  background: #fff;
  padding: 13px 20px 12px;
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.051);
`;

const IndexText = styled.p`
  display: flex;
  width: 28px;
  height: 28px;
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textSecondary};
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.backgroundLight};
  flex: 0 0 auto;
`;

const TextWrapper = styled.div`
  width: 100%;
  margin-left: 12px;
  flex: 0 1 auto;
`;

const Title = styled.p`
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
`;

const SetText = styled.p`
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 6px;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 0px 10px;
`;

const IconBtn = styled.button`
  width: 16px;
  height: 16px;
`;

const IconMove = styled.img`
  width: 10px;
  height: 8px;
`;

const IconRemove = styled.img`
  width: 16px;
  height: 16px;
`;

const IconDetail = styled.img`
  width: 7px;
  height: 10px;
`;

export default RoutineItem;

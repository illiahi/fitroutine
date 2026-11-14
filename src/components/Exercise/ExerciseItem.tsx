import styled from "styled-components";

import DumbelIc from "@images/home/ic_home_dumbell.svg";
import PlusIc from "@images/common/ic_common_plus.svg";
import CheckIc from "@images/common/ic_common_check.svg";

interface ExerciseItemProps {
  id: number;
  name: string;
  equipmentName: string;
  targetMuscles: string[];
  selected: number[];
  setSelected: (id: number) => void;
}

const ExerciseItem = ({
  id,
  name,
  equipmentName,
  targetMuscles,
  selected,
  setSelected,
}: ExerciseItemProps) => {
  return (
    <Item data-selected={selected.includes(id)}>
      <ItemThumb>
        <ItemThumbIcon src={DumbelIc} />
        <ItemThumbText>{equipmentName}</ItemThumbText>
      </ItemThumb>
      <ItemInfo>
        <ItemTitle>{name}</ItemTitle>
        <ItemIntroText>{targetMuscles.join(" · ")}</ItemIntroText>
      </ItemInfo>
      <ItemAddBtn type="button" onClick={() => setSelected(id)}>
        추가 버튼
      </ItemAddBtn>
    </Item>
  );
};

const Item = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  background: #fff;
  padding: 11px 12px;
  gap: 0 12px;

  &[data-selected="true"] {
    background: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const ItemThumb = styled.div`
  display: flex;
  width: 52px;
  height: 52px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.backgroundLight};
  flex: 0 0 auto;
`;

const ItemThumbIcon = styled.img`
  width: 22px;
  height: 22px;
`;

const ItemThumbText = styled.p`
  font-size: 10px;
  font-weight: bold;
  line-height: 1;
  margin-top: 5px;
`;

const ItemInfo = styled.div`
  width: 100%;
  flex: 0 1 auto;
`;

const ItemTitle = styled.p`
  font-size: 14px;
  font-weight: bold;
  line-height: 1;
`;

const ItemIntroText = styled.p`
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  color: #64748b;
  margin-top: 7px;
`;

const ItemAddBtn = styled.button`
  position: relative;
  width: 30px;
  height: 30px;
  font-size: 0;
  border-radius: 100%;
  border: 1px solid ${({ theme }) => theme.colors.border};
  flex: 0 0 auto;

  &::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 16px;
    height: 16px;
    background: url("${PlusIc}") no-repeat;
    background-size: cover;
    background-position: center center;
  }

  [data-selected="true"] & {
    background: ${({ theme }) => theme.colors.primary};

    &::before {
      background: url("${CheckIc}") no-repeat;
      width: 12px;
      height: 9px;
    }
  }
`;

export default ExerciseItem;

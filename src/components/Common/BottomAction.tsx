import styled from "styled-components";
import { useBottomAction } from "@contexts/BottomActionContext";

const BottomAction = () => {
  const { bottomAction } = useBottomAction();

  if (!bottomAction) return;

  const { text, disabled, onClick } = bottomAction;

  return (
    <FixedBox>
      <Button type="button" disabled={disabled} onClick={onClick}>
        {text}
      </Button>
    </FixedBox>
  );
};

const FixedBox = styled.div`
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  padding: 16px 20px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: #fff;
  z-index: 100;
`;

const Button = styled.button`
  width: 100%;
  height: 52px;
  font-size: 16px;
  font-weight: 800;
  line-height: 1;
  text-align: center;
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.primary};

  &:disabled {
    color: #64748b;
    background: ${({ theme }) => theme.colors.border};
  }
`;

export default BottomAction;

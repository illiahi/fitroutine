import styled from "styled-components";

interface PrimaryBtnProps {
  title: string;
  event: () => void;
}

const PrimaryBtn = ({ title, event }: PrimaryBtnProps) => {
  return <Btn onClick={event}>{title}</Btn>;
};

const Btn = styled.button`
  width: 100%;
  height: 52px;
  font-size: 16px;
  font-weight: 800;
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.primary};
`;

export default PrimaryBtn;

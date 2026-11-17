import { useEffect, useRef } from "react";
import styled from "styled-components";
import { disableBodyScroll, enableBodyScroll } from "body-scroll-lock";

interface Props {
  isOpen: boolean;
  children: React.ReactNode;
}

const FullModal = ({ isOpen, children }: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = modalRef.current;

    if (!isOpen || !target) return;

    disableBodyScroll(target);

    return () => {
      enableBodyScroll(target);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return <ModalContainer ref={modalRef}>{children}</ModalContainer>;
};

const ModalContainer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;

  width: 100%;
  height: 100dvh;
  padding: 0 20px;

  display: flex;
  flex-direction: column;

  background: #fff;

  overflow-y: auto;
  overscroll-behavior: contain;
`;

export default FullModal;

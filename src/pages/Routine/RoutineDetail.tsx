import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";
import { useBottomAction } from "@contexts/BottomActionContext";

const RoutineDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { setHeader } = useHeader();
  const { setBottomAction } = useBottomAction();

  useEffect(() => {
    setHeader({ title: "가슴 + 삼두", subTitle: "" });
    setBottomAction({
      text: "루틴 수정",
      disabled: false,
      onClick: () => {},
    });
  }, []);

  return (
    <div>
      <p>hello world</p>
    </div>
  );
};

export default RoutineDetail;

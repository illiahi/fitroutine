import { useLayoutEffect } from "react";
import { useHeader } from "@contexts/HeaderContext";

const Create = () => {
  const { setHeader } = useHeader();

  useLayoutEffect(() => {
    setHeader({ title: "루틴 만들기", subTitle: "" });
  }, []);

  return (
    <div>
      <p>hello world</p>
    </div>
  );
};

export default Create;

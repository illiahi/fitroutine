import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";

import LeftArrowIc from "@images/common/ic_common_arrow_left_black.svg";

const BackHeader = () => {
  const navigate = useNavigate();
  const {
    header: { title, subTitle, label, backLink },
  } = useHeader();
  const handleBack = () => {
    if (backLink) navigate(backLink);
    else navigate(-1);
  };

  return (
    <Wrapper>
      <InnerLeft type="button" onClick={handleBack}>
        <BackImgWrapper>
          <BackImg src={LeftArrowIc} />
        </BackImgWrapper>
        <TitleWrapper>
          <Title>{title}</Title>
          {subTitle && <SubTitle>{subTitle}</SubTitle>}
        </TitleWrapper>
      </InnerLeft>
      {label && <Label>{label}</Label>}
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
`;

const InnerLeft = styled.button`
  display: flex;
  align-items: center;
  flex: 0 1 auto;
`;

const BackImgWrapper = styled.figure`
  position: relative;
  width: 24px;
  height: 24px;
  margin-right: 8px;
  font-size: 0;
`;

const BackImg = styled.img`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 18px;
  height: 18px;
`;

const TitleWrapper = styled.div`
  font-size: 0;
`;

const Title = styled.p`
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
  padding-top: 3px;
`;

const SubTitle = styled.p`
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  text-align: left;
  padding-top: 3px;
  margin-top: 2px;
`;

const Label = styled.p`
  display: inline-block;
  font-size: 12px;
  font-weight: bold;
  line-height: 1;
  border-radius: 8px;
  background: color-mix(in srgb, ${({ theme }) => theme.colors.primary} 10%, transparent);
  padding: 4px 10px;
  flex: 0 0 auto;
`;

export default BackHeader;

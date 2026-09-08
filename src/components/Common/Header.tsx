import styled from "styled-components";
import { useHeader } from "@contexts/HeaderContext";

import Avatar from "@images/profile/img_default_avatar.png";

const Header = () => {
  const {
    header: { title, subTitle },
  } = useHeader();

  return (
    <Wrapper>
      <TitleWrapper>
        <Title>{title}</Title>
        <SubTitle>{subTitle}</SubTitle>
      </TitleWrapper>
      <ProfileWrapper>
        <ProfileImg src={Avatar} />
      </ProfileWrapper>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const TitleWrapper = styled.div`
  font-size: 0;
`;

const Title = styled.p`
  font-size: 22px;
  font-weight: 800;
`;

const SubTitle = styled.p`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 4px;
`;

const ProfileWrapper = styled.figure`
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 100%;
  background: #fff;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 100%;
`;

const ProfileImg = styled.img`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 38px;
  height: 38px;
  border-radius: 100%;
`;

export default Header;

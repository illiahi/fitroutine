import styled from "styled-components";
import { NavLink } from "react-router-dom";

import HomeIc from "@images/dockbar/ic_dockbar_home.svg";
import CalendarIc from "@images/dockbar/ic_dockbar_calendar.svg";
import RecordIc from "@images/dockbar/ic_dockbar_record.svg";
import ChartIc from "@images/dockbar/ic_dockbar_chart.svg";
import SettingsIc from "@images/dockbar/ic_dockbar_settings.svg";

const Dockbar = () => {
  const icons = [
    {
      icon: HomeIc,
      title: "홈",
      link: "/",
    },
    {
      icon: CalendarIc,
      title: "루틴",
      link: "/routine",
    },
    {
      icon: RecordIc,
      title: "기록",
      link: "/records",
    },
    {
      icon: ChartIc,
      title: "통계",
      link: "/statistics",
    },
    {
      icon: SettingsIc,
      title: "설정",
      link: "/settings",
    },
  ];

  return (
    <DockbarWrapper>
      <DockbarList>
        {icons.map(({ icon, title, link }, index) => (
          <DockbarItem key={index} to={link}>
            <DockbarItemIcWrapper>
              <DockbarItemIc src={icon} alt={title} />
            </DockbarItemIcWrapper>
            <DockbarItemText>{title}</DockbarItemText>
          </DockbarItem>
        ))}
      </DockbarList>
    </DockbarWrapper>
  );
};

const DockbarWrapper = styled.div`
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  background: #fff;
  padding: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  z-index: 1000;
`;

const DockbarList = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
`;

const DockbarItem = styled(NavLink)`
  width: calc(100% / 5);
  font-size: 0;
  text-align: center;
  color: ${({ theme }) => theme.colors.textTertiary};

  &.active {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const DockbarItemIcWrapper = styled.div`
  width: 22px;
  height: 22px;
  margin: 0 auto 4px;
`;

const DockbarItemIc = styled.img`
  width: 100%;
  height: 100%;

  .active & {
    filter: brightness(0) saturate(100%) invert(8%) sepia(16%) saturate(1404%) hue-rotate(183deg)
      brightness(95%) contrast(97%);
  }
`;

const DockbarItemText = styled.p`
  font-size: 11px;
  color: inherit;
  font-weight: 500;
`;

export default Dockbar;

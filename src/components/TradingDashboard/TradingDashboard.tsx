import React from 'react';
import styled from 'styled-components';
import LogoIcon from '../../../public/icons/logo.svg';
import InformationIcon from '../../../public/icons/information-circle.svg';
import EllipseIcon from '../../../public/icons/ellipse.svg';
import ViewBoardsIcon from '../../../public/icons/view-boards.svg';
import ViewGridIcon from '../../../public/icons/view-grid.svg';
import ViewListIcon from '../../../public/icons/view-list.svg';
import SettingIcon from '../../../public/icons/setting.svg';
import { device } from '@/constants/breakpoints';

const TradingDashboard = () => {
  return (
    <Container>
      <DashboardContainer>
        <BLock style={{ width: '136px' }}>
          <BlurredContainer>
            <EllipseIcon />
          </BlurredContainer>
          <TitleBlock>
            Мой рейтинг
            <WrapperInfoIcon>
              <InformationIcon />
            </WrapperInfoIcon>
          </TitleBlock>
          <TextBlock>
            <WrapperIcon>
              <LogoIcon />
            </WrapperIcon>
            4.5
          </TextBlock>
        </BLock>
        <BLock style={{ width: '110px' }}>
          <TitleBlock>Сделок</TitleBlock>
          <TextBlock>158</TextBlock>
        </BLock>
        <BLock style={{ width: '180px' }}>
          <TitleBlock>Прибыль, USDT </TitleBlock>
          <TakeBlock>
            <TakeText>+43</TakeText>
            <TakeContent>+3 тейка</TakeContent>
          </TakeBlock>
        </BLock>
        <CustomBLock style={{ width: '151px' }}>
          <CustomTakeBlock>
            <TitleBlock>В плюсе</TitleBlock>
            <TakeText>38%</TakeText>
          </CustomTakeBlock>
          <CustomTakeBlock>
            <TitleBlock>Тейки</TitleBlock>
            <TakeText style={{ color: 'rgba(226, 167, 66, 1)' }}>
              ~ 1,9
            </TakeText>
          </CustomTakeBlock>
        </CustomBLock>
        <BLock style={{ width: '144px' }}>
          <TitleBlock>Ср. прибыль</TitleBlock>
          <TextBlock>~ 5,2</TextBlock>
        </BLock>
        <BLock style={{ width: '144px' }}>
          <TitleBlock>Рейтинг</TitleBlock>
          <TextBlock>884 место</TextBlock>
        </BLock>
      </DashboardContainer>
      <SchemeContainer>
        <SchemeContent>
          <WrapperIconSetting>
            <SettingIcon />
          </WrapperIconSetting>
          <SchemeBlock>
            <WrapperIconScheme>
              <ViewListIcon />
            </WrapperIconScheme>
            <WrapperIconScheme>
              <ViewBoardsIcon />
            </WrapperIconScheme>
            <WrapperIconScheme>
              <ViewGridIcon />
            </WrapperIconScheme>
          </SchemeBlock>
        </SchemeContent>
      </SchemeContainer>
    </Container>
  );
};

export default TradingDashboard;

const Container = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  justify-content: space-between;
  ${device.mobile} {
    flex-direction: column;
  }
`;

const DashboardContainer = styled.div`
  display: flex;
  gap: 8px;
  ${device.tablet} {
    grid-template-columns: 1fr 1fr;
    display: grid;
  }
  ${device.mobile} {
    grid-template-columns: 1fr;
  }
`;

const SchemeContainer = styled.div`
  display: flex;
  align-items: flex-end;
`;

const SchemeContent = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;

const SchemeBlock = styled.div`
  display: flex;
  gap: 8px;
`;

const WrapperIconSetting = styled.div`
  display: flex;
  padding-right: 16px;
  border-right: 1px solid rgba(231, 235, 234, 1);
  & > svg {
    width: 24px;
    height: 24px;
  }
`;

const WrapperIconScheme = styled.div`
  display: flex;
  width: 32px;
  height: 32px;
  align-items: center;
  justify-content: center;
  background: transparent;
  border-radius: 6px;
  transition: all 0.3s ease;
  cursor: pointer;

  & > svg {
    width: 24px;
    height: 24px;
    & > path {
      stroke: rgba(188, 194, 193, 1);
    }
  }

  &:hover {
    background: rgba(240, 245, 244, 1);

    & > svg {
      & > path {
        stroke: rgba(50, 154, 133, 1);
      }
    }
  }
`;

const BLock = styled.div`
  padding: 10px 16px;
  background: #f5faf9;
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 67px;
  justify-content: center;
  position: relative;
  overflow: hidden;
  white-space: nowrap;
`;

const CustomBLock = styled(BLock)`
  flex-direction: inherit;
  gap: 16px;
  justify-content: space-between;
  align-items: center;
  overflow: initial;
  &::after {
    content: '';
    position: absolute;
    top: -2px;
    right: 0;
    width: 8px;
    height: 8px;
    background: rgba(226, 167, 66, 1);
    border-radius: 50%;
  }
`;

const CustomTakeBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const TitleBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 400;
  font-size: 14px;
  line-height: 121%;
  color: #a2a6a5;
`;

const TextBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  font-size: 20px;
  line-height: 100%;
`;

const WrapperIcon = styled.div`
  display: flex;
  & > svg {
    width: 16px;
    height: 16px;
  }
`;

const WrapperInfoIcon = styled.div`
  display: flex;
  margin-top: 2px;
  & > svg {
    width: 12px;
    height: 12px;
  }
`;

const BlurredContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  & > svg {
    width: 100%;
    height: 100%;
  }
`;

const TakeBlock = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const TakeText = styled.div`
  display: flex;
  font-weight: 500;
  font-size: 20px;
  line-height: 100%;
  color: rgba(50, 154, 133, 1);
`;

const TakeContent = styled.div`
  display: flex;
  font-weight: 500;
  font-size: 9px;
  line-height: 100%;
  color: rgba(50, 154, 133, 1);
  background: rgba(252, 255, 254, 1);
  border-radius: 2px;
  padding: 2px 3px;
`;

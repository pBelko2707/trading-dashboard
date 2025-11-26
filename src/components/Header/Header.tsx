'use client';
import * as React from 'react';
import styled from 'styled-components';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import LogoIcon from '../../../public/icons/logo.svg';
import SimulatorIcon from '../../../public/icons/simulator.svg';
import GlobeIcon from '../../../public/icons/globe-alt.svg';
import QRIcon from '../../../public/icons/qr.svg';
import HomeIcon from '../../../public/icons/home.svg';
import ChartBarIcon from '../../../public/icons/chart-bar.svg';
import ProfileImg from '../../../public/images/profile.png';
import { useLanguage } from '@/hooks/useLanguage';
import { device } from '@/constants/breakpoints';

const Header = () => {
  const t = useTranslations('Header' as any);
  const { currentLocale, switchLanguage } = useLanguage();

  const navButtons = [
    { id: 1, icon: <SimulatorIcon />, text: t('nav.simulator') },
    { id: 2, icon: <HomeIcon />, text: t('nav.markets') },
    { id: 3, icon: <ChartBarIcon />, text: t('nav.statistics') },
  ];

  const nextLocale = currentLocale === 'ru' ? 'en' : 'ru';

  return (
    <HeaderContainer>
      <LeftContent>
        <WrapperIconLogo>
          <LogoIcon />
        </WrapperIconLogo>
        <NavBar>
          {navButtons.map((button) => (
            <NavButton key={button.id}>
              {button.icon}
              {button.text}
            </NavButton>
          ))}
        </NavBar>
      </LeftContent>
      <RightContent>
        <LanguageButton onClick={() => switchLanguage(nextLocale)}>
          <ButtonIcon>
            <GlobeIcon />
          </ButtonIcon>
          {t('language')}
        </LanguageButton>
        <WrapperProfile>
          <WrapperQRIcon>
            <QRIcon />
          </WrapperQRIcon>
          <BlockProfile>
            <WrapperImageProfile>
              <Image
                src={ProfileImg}
                width={32}
                height={32}
                alt="Profile"
                unoptimized={true}
              />
            </WrapperImageProfile>
            <BlockCount>30</BlockCount>
          </BlockProfile>
        </WrapperProfile>
      </RightContent>
    </HeaderContainer>
  );
};

export default Header;

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 24px 0 16px 0;
  border-bottom: 1px solid #e7ebea;
  margin-bottom: 41px;
  gap: 10px;
  ${device.mobile} {
    margin-bottom: 20px;
  }
`;

const NavBar = styled.nav`
  display: flex;
  align-items: center;
  gap: 24px;
  ${device.mobile} {
    gap: 10px;
    flex-direction: column;
  }
`;

const NavButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: none;
  border: none;
  cursor: pointer;
  color: #a2a6a5;
  transition: all 0.3s ease;
  font-weight: 400;
  font-size: 14px;
  line-height: 121%;

  & > svg {
    display: flex;
    width: 20px;
    height: 20px;
  }

  &:hover {
    color: #329a85;
    transform: translateY(-1px);
    & > svg {
      & > path {
        fill: #329a85;
      }
    }
  }

  &:active {
    transform: translateY(0);
  }
`;

const LanguageButton = styled.button`
  display: flex;
  flex-direction: column;
  gap: 2px;
  color: #a2a6a5;
  font-weight: 400;
  font-size: 14px;
  line-height: 121%;
  transition: all 0.3s ease;
  &:hover {
    color: #329a85;
    transform: translateY(-1px);
    & svg {
      & > path {
        fill: #329a85;
      }
    }
  }
`;

const ButtonIcon = styled.div`
  display: flex;
  & > svg {
    width: 20px;
    height: 20px;
  }
`;

const LeftContent = styled.div`
  display: flex;
  align-items: center;
  gap: 40px;
  ${device.mobile} {
    gap: 10px;
  }
`;

const WrapperIconLogo = styled.div`
  display: flex;
  & > svg {
    width: 32px;
    height: 32px;
  }
`;

const RightContent = styled.div`
  display: flex;
  align-items: center;
  gap: 40px;
  ${device.mobile} {
    gap: 10px;
    flex-direction: column;
  }
`;

const WrapperQRIcon = styled.div`
  display: flex;
  & > svg {
    width: 40px;
    height: 40px;
  }
`;

const WrapperProfile = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
  ${device.mobile} {
    gap: 12px;
    flex-direction: column;
  }
`;

const BlockProfile = styled.div`
  display: flex;
  position: relative;
`;

const WrapperImageProfile = styled.div`
  display: flex;
`;

const BlockCount = styled.div`
  display: flex;
  position: absolute;
  left: 16px;
  top: -5px;
  line-height: 100%;
  align-items: center;
  justify-content: center;
  background: #f0f5f4;
  color: #329a85;
  font-weight: 500;
  font-size: 9px;
  padding: 1px 4px;
  box-sizing: border-box;
  border-radius: 4px;
  width: 20px;
  height: 13px;
`;

const Title = styled.h1``;

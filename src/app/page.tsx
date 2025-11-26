'use client';
import Header from '@/components/Header/Header';
import styled from 'styled-components';
import { useStore } from '@/stores';
import { useEffect, useState } from 'react';
import DateFilter from '@/components/DateFilter/DateFilter';
import TradeFilters from '@/components/TradeFilters/TradeFilters';
import TradesTable from '@/components/TradesTable/TradesTable';
import TradingDashboard from '@/components/TradingDashboard/TradingDashboard';
import ArrowIcon from '../../public/icons/cheveron-down.svg';
import { CircularProgress, Typography } from '@mui/material';

export default function HomePage() {
  const { tradesStore } = useStore();
  const [isTableCollapsed, setIsTableCollapsed] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsInitialLoading(true);
      await tradesStore.fetchTrades();
      setIsInitialLoading(false);
    };

    loadData();
  }, [tradesStore]);

  const handleToggleTable = () => {
    setIsTableCollapsed(!isTableCollapsed);
  };

  return (
    <Container>
      <>
        {isInitialLoading ? (
          <LoadingContainer>
            <CircularProgress
              size={60}
              sx={{
                color: 'rgba(162, 166, 165, 1)',
              }}
            />
            <Typography variant="h6" color="text.secondary">
              Загрузка данных...
            </Typography>
          </LoadingContainer>
        ) : (
          <>
            <Header />
            <main>
              <Title>Общая статистика</Title>
              <DateFilter tradesStore={tradesStore} />
              <TradeFilters tradesStore={tradesStore} />
              <TradingDashboard />
              <TableContainer $collapsed={isTableCollapsed}>
                <TradesTable tradesStore={tradesStore} />
              </TableContainer>
            </main>
            <Footer>
              <BlockFooter
                onClick={handleToggleTable}
                $rotated={isTableCollapsed}
              >
                <ArrowIcon />
              </BlockFooter>
            </Footer>
          </>
        )}
      </>
    </Container>
  );
}

const Container = styled.div`
  width: 100%;
  max-width: 1860px;
  display: flex;
  flex-direction: column;
`;

const LoadingContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 100px;
`;

const Title = styled.h1`
  font-weight: 600;
  font-size: 20px;
  line-height: 100%;
  margin-bottom: 20px;
`;

const Footer = styled.footer`
  width: 100%;
  margin-top: 65px;
  justify-content: flex-end;
  display: flex;
  margin-bottom: 40px;
`;

const TableContainer = styled.div<{ $collapsed: boolean }>`
  opacity: ${({ $collapsed }) => ($collapsed ? '0' : '1')};
  max-height: ${({ $collapsed }) => ($collapsed ? '0' : '1000px')};
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateZ(0);
  pointer-events: ${({ $collapsed }) => ($collapsed ? 'none' : 'auto')};
`;

const BlockFooter = styled.div<{ $rotated: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: rgba(240, 245, 244, 1);

  & > svg {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform: ${({ $rotated }) =>
      $rotated ? 'rotate(0deg)' : 'rotate(180deg)'};
    width: 24px;
    height: 24px;
  }
`;

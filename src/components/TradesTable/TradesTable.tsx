import React from 'react';
import { observer } from 'mobx-react-lite';
import styled from 'styled-components';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from '@mui/material';
import TradesStore, {
  availableStrategies,
  TradeTakeProfit,
  tableHeaders,
} from '@/stores/tradesStore';
import ExternalLinkIcon from '../../../public/icons/external-link.svg';
import Image from 'next/image';
import EditableCell from '@/components/TradesTable/components/EditableCell';
import EditableSelectCell from '@/components/TradesTable/components/EditableSelectCell';
import LogoIcon from '../../../public/icons/logo.svg';

interface TradesTableProps {
  tradesStore: TradesStore;
}

const TradesTable: React.FC<TradesTableProps> = observer(({ tradesStore }) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  };

  const formatTradeId = (id: number | string) => {
    const str = String(id).padStart(5, '0');
    return `${str.slice(0, 2)} ${str.slice(2)}`;
  };

  const getHeaderStyles = (id: number) => {
    const stylesMap: Record<number, any> = {
      0: { textAlign: 'left', minWidth: '40px' }, // ID
      1: { textAlign: 'left', minWidth: '100px' }, // Дата входа
      2: { textAlign: 'left', minWidth: '110px' }, // Инструмент
      3: { textAlign: 'right', minWidth: '80px' }, // Итог, USDT
      4: { textAlign: 'right', minWidth: '110px' }, // Пик в %
      5: { textAlign: 'right', minWidth: '100px' }, // Цена входа
      6: { textAlign: 'right', minWidth: '100px' }, // Стоп лосс
      7: { textAlign: 'right', minWidth: '100px' }, // Кол-во монет
      8: { textAlign: 'right', minWidth: '100px' }, // На сумму, USDT
      9: { textAlign: 'center', minWidth: '100px' }, // Тейк
      10: { textAlign: 'left', minWidth: '140px' }, // Стратегия
      11: { textAlign: 'left', minWidth: '120px' }, // Депозит, % риска
      12: { textAlign: 'left', minWidth: '50px' }, // График
      13: { textAlign: 'center', minWidth: '60px' }, // Рейтинг
    };

    return stylesMap[id] || { textAlign: 'left', minWidth: 'auto' };
  };

  return (
    <>
      {tradesStore.trades.length > 0 ? (
        <CustomTableContainer>
          <CustomTable>
            {/* Заголовок */}
            <TableHead>
              <TableRow sx={{ height: '19px' }}>
                {tableHeaders.map((h, index) => (
                  <CustomTableCell key={h.id} sx={getHeaderStyles(h.id)}>
                    {h.id === 13 && (
                      <WrapperIconLogo>
                        <LogoIcon />
                      </WrapperIconLogo>
                    )}
                    {h.label}
                  </CustomTableCell>
                ))}
              </TableRow>
            </TableHead>

            {/* Строки */}
            <TableBody>
              {tradesStore.trades.map((trade) => (
                <TableRow key={trade.id}>
                  <CustomBodyIdTableCell>
                    {formatTradeId(trade.id)}
                  </CustomBodyIdTableCell>
                  <CustomBodyTableCell>
                    <BlockContent>
                      <div>{formatDate(trade.date.date)}</div>
                      <BlockTime>{trade.date.time}</BlockTime>
                    </BlockContent>
                  </CustomBodyTableCell>

                  {/* Инструмент */}
                  <CustomBodyTableCell>
                    <BlockContent>
                      <div>{trade.symbol.base}</div>
                      <TradeStatusCell status={trade.symbol.position}>
                        {trade.symbol.position}
                      </TradeStatusCell>
                    </BlockContent>
                  </CustomBodyTableCell>

                  {/* Итог */}
                  <CustomBodyTableCell>
                    <WrapperBlock>
                      <BlockContent>
                        <TradeStatusText status={trade.symbol.position}>
                          {trade.result.value}
                        </TradeStatusText>
                        <TradeStatusCell status={trade.symbol.position}>
                          {trade.result.take} тейк
                        </TradeStatusCell>
                      </BlockContent>
                      <WrapperIcon>
                        <a href={'#'} target="_blank" rel="noopener noreferrer">
                          <ExternalLinkIcon />
                        </a>
                      </WrapperIcon>
                    </WrapperBlock>
                  </CustomBodyTableCell>

                  {/* Пик */}
                  <CustomBodyTableCell>
                    <BlockPeak>
                      {trade.peak}
                      <span>&nbsp;из&nbsp;</span>
                      {trade.peak}%
                    </BlockPeak>
                  </CustomBodyTableCell>

                  {/* Цена входа */}
                  <CustomBodyTableCell sx={{ textAlign: 'right' }}>
                    {trade.entryPrice}
                  </CustomBodyTableCell>

                  {/* Стоп-лосс */}
                  <EditableCell
                    value={String(trade.stopLoss)}
                    onChange={(val) =>
                      tradesStore.updateTrade(trade.id, {
                        stopLoss: Number(val),
                      })
                    }
                  />

                  {/* Кол-во монет */}
                  <CustomBodyTableCell sx={{ textAlign: 'right' }}>
                    {trade.quantity}
                  </CustomBodyTableCell>

                  <CustomBodyTableCell>
                    <BlockContent style={{ alignItems: 'flex-end' }}>
                      <div>{trade.amount.value}</div>
                      <BlockTime>{trade.amount.multiplier}</BlockTime>
                    </BlockContent>
                  </CustomBodyTableCell>

                  {/* Тейк */}
                  <EditableCell
                    value={String(trade.takeProfit.value)}
                    ratio={trade.takeProfit.ratio}
                    onChange={(val) =>
                      tradesStore.updateTrade(trade.id, {
                        takeProfit: {
                          ...trade.takeProfit,
                          value: Number(val),
                        } as TradeTakeProfit,
                      })
                    }
                  />

                  {/* Стратегия */}
                  <EditableSelectCell
                    value={trade.strategy}
                    options={availableStrategies}
                    onChange={(val) =>
                      tradesStore.updateTrade(trade.id, { strategy: val })
                    }
                  />

                  {/* Депозит */}
                  <CustomBodyTableCell>
                    {trade.deposit.amount}
                    <Separator>|</Separator>
                    {trade.deposit.multiplier}
                  </CustomBodyTableCell>

                  {/* График */}
                  <CustomBodyTableCell>
                    <Image
                      src={trade.chart}
                      alt={'Schedule'}
                      unoptimized={true}
                      width={28}
                      height={28}
                    />
                  </CustomBodyTableCell>

                  {/* Рейтинг */}
                  <CustomBodyTableCell>
                    <RatingText rating={trade.rating}>
                      {trade.rating.toFixed(1).split('.')[0]}
                      <span>.</span>
                      {trade.rating.toFixed(1).split('.')[1]}
                    </RatingText>
                  </CustomBodyTableCell>
                </TableRow>
              ))}
            </TableBody>
          </CustomTable>
        </CustomTableContainer>
      ) : (
        <NothingFoundBlock>
          По выбранным фильтрам ничего не найдено. Попробуйте изменить параметры
          поиска.
        </NothingFoundBlock>
      )}
    </>
  );
});

export default TradesTable;

const NothingFoundBlock = styled.div`
  display: flex;
  font-weight: 600;
  font-size: 18px;
  line-height: 100%;
  color: rgba(162, 166, 165, 1);
  margin: 0 auto;
  text-align: center;
  max-width: 300px;
`;

const CustomTableContainer = styled(TableContainer)`
  width: 100%;
  max-width: 1646px;
  overflow-x: auto;
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  transition: none;
`;

const CustomTable = styled(Table)`
  border-collapse: separate;
  border-spacing: 12px 8px;
`;

const CustomTableCell = styled(TableCell)`
  color: #a2a6a5;
  font-weight: 400;
  font-size: 12px;
  line-height: 100%;
  border: none;
  letter-spacing: normal;
  white-space: nowrap;
  padding: 0 0 4px 0;
  &:last-child {
    padding-right: 0;
  }
`;

export const CustomBodyTableCell = styled(CustomTableCell)`
  font-weight: 500;
  font-size: 14px;
  color: #1f2423;
  padding: 6px 0 6px 0;
`;

export const CustomBodyIdTableCell = styled(CustomBodyTableCell)`
  color: #a2a6a5;
  font-weight: 400;
  font-size: 12px;
`;

export const BlockContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const WrapperBlock = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: flex-end;
`;

export const BlockTime = styled.div`
  display: flex;
  background: #f0f5f4;
  padding: 1px 3px;
  font-weight: 600;
  font-size: 9px;
  line-height: 100%;
  color: #a2a6a5;
  width: fit-content;
  border-radius: 2px;
  height: 13px;
  align-items: center;
`;

const TradeStatusCell = styled.div<{ status: string }>`
  display: flex;
  padding: 1px 3px;
  font-weight: 600;
  font-size: 9px;
  line-height: 100%;
  width: fit-content;
  border-radius: 2px;
  height: 13px;
  align-items: center;
  background: ${({ status }) => (status === 'LONG' ? '#F0F5F4' : '#F5F0F0')};
  color: ${({ status }) => (status === 'LONG' ? '#329A85' : '#E25E42')};
`;

const TradeStatusText = styled.div<{ status: string }>`
  display: flex;
  font-weight: 500;
  font-size: 14px;
  line-height: 100%;
  color: ${({ status }) => (status === 'LONG' ? '#329A85' : '#E25E42')};
`;

const WrapperIcon = styled.div`
  display: flex;
  & svg {
    width: 16px;
    height: 16px;
  }
`;

const BlockPeak = styled.div`
  display: flex;
  background: #f0f5f4;
  font-weight: 500;
  font-size: 14px;
  line-height: 100%;
  color: #329a85;
  border-radius: 3px;
  padding: 2px 6px;
  position: relative;
  margin-left: auto;
  width: fit-content;
  &::after {
    content: '';
    border-radius: 2px;
    position: absolute;
    left: 2px;
    right: 2px;
    bottom: -1px;
    height: 1px;
    background: #329a85;
  }
  & > span {
    font-weight: 400;
    font-size: 12px;
  }
`;

export const WrapperEdit = styled.div`
  display: flex;
  gap: 6px;
  cursor: pointer;
  align-items: center;
`;

export const WrapperIconEdit = styled.div`
  display: flex;
  & svg {
    width: 12px;
    height: 12px;
  }
`;

export const CustomTextField = styled(TextField)`
  & input {
    padding: 5px;
    font-size: 14px;
  }
`;

export const Ellipsis = styled.div`
  width: 108px;
  height: 17px;
  margin-top: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow-wrap: break-word;
`;

const Separator = styled.span`
  margin: 0 4px;
  color: #d4d9d8;
`;

const WrapperIconLogo = styled.span`
  margin-right: 6px;
  & > svg {
    width: 10px;
    height: 10px;
    & > path {
      fill: rgba(162, 166, 165, 1);
    }
  }
`;

const RatingText = styled.div<{ rating: number }>`
  position: relative;
  font-weight: 500;
  font-size: 20px;
  line-height: 100%;
  color: rgba(31, 36, 35, 1);

  &::before {
    content: '${({ rating }) => rating.toFixed(1)}';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: ${({ rating }) => {
      if (rating >= 4 && rating < 5) return 'rgba(50, 154, 133, 0.4)';
      if (rating >= 3 && rating < 4) return 'rgba(211, 148, 10, 0.2)';
      if (rating >= 0 && rating < 3) return 'rgba(226, 94, 66, 0.2)';
      if (rating === 5) return 'rgba(50, 154, 133, 1)';
      return 'rgba(31,36,35,1)';
    }};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    z-index: 1;
  }
`;

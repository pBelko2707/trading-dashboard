import React, { useEffect, useState } from 'react';
import { Autocomplete, TextField } from '@mui/material';
import TradesStore, {
  availableCoins,
  availablePositions,
  availableStrategies,
  availableStatuses,
  availableTypes,
  availableTradeTypes,
} from '@/stores/tradesStore';
import ArrowIcon from '../../../public/icons/cheveron-down.svg';
import { observer } from 'mobx-react-lite';
import styled from 'styled-components';
import { device } from '@/constants/breakpoints';

interface FiltersProps {
  tradesStore: TradesStore;
}

const TradeFilters: React.FC<FiltersProps> = observer(({ tradesStore }) => {
  const [selectedCoin, setSelectedCoin] = useState<string | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedStrategy, setSelectedStrategy] = useState<string | null>(null);
  const [selectedTradeType, setSelectedTradeType] = useState<string | null>(
    null
  );

  useEffect(() => {
    setSelectedCoin(null);
    setSelectedPosition(null);
    setSelectedType(null);
    setSelectedStatus(null);
    setSelectedStrategy(null);
    setSelectedTradeType(null);
  }, [tradesStore.filters.startDate, tradesStore.filters.endDate]);

  // Обработчики для каждого фильтра
  const handleCoinFilterChange = (
    event: React.SyntheticEvent,
    newValue: string | null
  ) => {
    setSelectedCoin(newValue);
    tradesStore.setCoinFilter(newValue ? [newValue] : []);
  };

  const handlePositionFilterChange = (
    event: React.SyntheticEvent,
    newValue: string | null
  ) => {
    setSelectedPosition(newValue);
    tradesStore.setPositionFilter(
      newValue ? [newValue as 'LONG' | 'SHORT'] : []
    );
  };

  const handleTypeFilterChange = (
    event: React.SyntheticEvent,
    newValue: string | null
  ) => {
    setSelectedType(newValue);
    tradesStore.setTypeFilter(newValue ? [newValue as 'buy' | 'sell'] : []);
  };

  const handleStatusFilterChange = (
    event: React.SyntheticEvent,
    newValue: string | null
  ) => {
    setSelectedStatus(newValue);
    tradesStore.setStatusFilter(
      newValue ? [newValue as 'completed' | 'pending'] : []
    );
  };

  const handleStrategyFilterChange = (
    event: React.SyntheticEvent,
    newValue: string | null
  ) => {
    setSelectedStrategy(newValue);
    tradesStore.setStrategyFilter(newValue ? [newValue] : []);
  };

  const handleTradeTypeFilterChange = (
    event: React.SyntheticEvent,
    newValue: string | null
  ) => {
    setSelectedTradeType(newValue);
    tradesStore.setTradeTypeFilter(newValue ? [newValue] : []);
  };

  const popperSx = {
    '& .MuiPaper-root': {
      marginTop: '5px',
    },
    '& .MuiAutocomplete-listbox': {
      padding: '0',
    },
    '& .MuiAutocomplete-option': {
      fontSize: '10px',
      padding: '5px',
      '&.Mui-focused': {
        bgcolor: '#F0F5F4',
      },
    },
  };

  return (
    <FiltersContainer>
      {/* Монеты */}
      <AutocompleteCustom
        options={availableCoins}
        popupIcon={<ArrowIcon />}
        value={selectedCoin}
        onChange={handleCoinFilterChange}
        sx={{
          width: 90,
        }}
        componentsProps={{ popper: { sx: popperSx } }}
        renderInput={(params) => <TextField {...params} label="Монеты" />}
      />

      {/* Направления */}
      <AutocompleteCustom
        options={availablePositions}
        popupIcon={<ArrowIcon />}
        value={selectedPosition}
        onChange={handlePositionFilterChange}
        sx={{
          width: 122,
        }}
        componentsProps={{ popper: { sx: popperSx } }}
        renderInput={(params) => <TextField {...params} label="Направления" />}
      />

      {/* Тип сделки */}
      <AutocompleteCustom
        options={availableTypes}
        popupIcon={<ArrowIcon />}
        value={selectedType}
        onChange={handleTypeFilterChange}
        sx={{
          width: 110,
        }}
        componentsProps={{ popper: { sx: popperSx } }}
        renderInput={(params) => <TextField {...params} label="Тип сделки" />}
      />

      {/* Тип торговли  */}
      <AutocompleteCustom
        options={availableTradeTypes}
        popupIcon={<ArrowIcon />}
        value={selectedTradeType}
        onChange={handleTradeTypeFilterChange}
        sx={{
          width: 122,
        }}
        componentsProps={{ popper: { sx: popperSx } }}
        renderInput={(params) => <TextField {...params} label="Тип торговли" />}
      />

      {/* Состояние сделки */}
      <AutocompleteCustom
        options={availableStatuses}
        popupIcon={<ArrowIcon />}
        value={selectedStatus}
        onChange={handleStatusFilterChange}
        sx={{
          width: 152,
        }}
        componentsProps={{ popper: { sx: popperSx } }}
        renderInput={(params) => (
          <TextField {...params} label="Состояние сделки" />
        )}
      />

      {/* Стратегия */}
      <AutocompleteCustom
        options={availableStrategies}
        popupIcon={<ArrowIcon />}
        value={selectedStrategy}
        onChange={handleStrategyFilterChange}
        sx={{
          width: 104,
        }}
        componentsProps={{ popper: { sx: popperSx } }}
        renderInput={(params) => <TextField {...params} label="Стратегия" />}
      />
    </FiltersContainer>
  );
});

export default TradeFilters;

const FiltersContainer = styled.div`
  display: flex;
  margin: 16px 0 22px 0;
  gap: 8px;
  ${device.mobile} {
    flex-direction: column;
    gap: 20px;
  }
`;

const AutocompleteCustom = styled(
  Autocomplete as typeof Autocomplete<string, false, false, false>
)`
  padding: 0;

  & .MuiInputBase-input {
    padding: 0 !important;
    font-weight: 500 !important;
    font-size: 12px !important;
    line-height: 100% !important;
    color: #1f2423 !important;
    height: auto !important;
  }

  & .MuiFormLabel-root {
    font-weight: 500 !important;
    font-size: 12px !important;
    line-height: 100% !important;
    color: #1f2423 !important;
    &[data-shrink='false'] {
      left: -3px !important;
      top: -9px !important;
    }
    &[data-shrink='true'] {
      left: 0 !important;
      top: -2px !important;
    }
  }

  & .MuiInputBase-root {
    padding: 6px 12px !important;
    border-radius: 100px !important;
    height: 28px !important;
    background: #f0f5f4 !important;
  }

  & .MuiOutlinedInput-notchedOutline {
    border-color: transparent !important;
    border-width: 0 !important;
  }

  & .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline {
    border-color: transparent !important;
    border-width: 0 !important;
  }
  & .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
    border-color: transparent !important;
    border-width: 0 !important;
  }

  & .MuiAutocomplete-endAdornment {
    display: flex !important;
    gap: 4px !important;
    position: relative !important;
    right: 0 !important;
    & button {
      width: 16px !important;
      height: 16px !important;
      padding: 0 !important;
      & > svg {
        width: 16px !important;
        height: 16px !important;
      }
    }
  }
`;

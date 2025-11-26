import React, { useState } from 'react';
import { ClickAwayListener, IconButton, Paper, Popper } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import dayjs, { Dayjs } from 'dayjs';
import { ru } from 'date-fns/locale/ru';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DateCalendar, LocalizationProvider } from '@mui/x-date-pickers';
import styled from 'styled-components';
import { observer } from 'mobx-react-lite';
import 'dayjs/locale/ru';
import TradesStore from '@/stores/tradesStore';
import { device } from '@/constants/breakpoints';

dayjs.locale('ru');

type DateRangeType =
  | 'today'
  | 'yesterday'
  | 'week'
  | 'month'
  | 'all'
  | 'custom';

interface DateFilterProps {
  tradesStore: TradesStore;
}

const DateFilter: React.FC<DateFilterProps> = observer(({ tradesStore }) => {
  const [selectedRange, setSelectedRange] = useState<DateRangeType | null>(
    null
  );
  const [customDate, setCustomDate] = useState<Dayjs | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleRangeClick = (
    range: DateRangeType,
    event?: React.MouseEvent<HTMLElement>
  ) => {
    setSelectedRange(range);

    const today = dayjs();
    let start: Dayjs | null = null;
    let end: Dayjs | null = null;

    switch (range) {
      case 'today':
        start = today.startOf('day');
        end = today.endOf('day');
        break;
      case 'yesterday':
        start = today.subtract(1, 'day').startOf('day');
        end = today.subtract(1, 'day').endOf('day');
        break;
      case 'week':
        start = today.subtract(7, 'day').startOf('day');
        end = today.endOf('day');
        break;
      case 'month':
        start = today.startOf('month');
        end = today.endOf('month');
        break;
      case 'all':
        start = null;
        end = null;
        break;
      case 'custom':
        if (customDate) {
          start = customDate.startOf('day');
          end = customDate.endOf('day');
        }
        break;
    }

    tradesStore.setDateFilter(start?.toISOString(), end?.toISOString());
  };

  const handleCalendarOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setCalendarOpen((prev) => !prev);
  };

  const handleCustomDateChange = (date: Date | null) => {
    if (!date) return;

    const d = dayjs(date);
    setCustomDate(d);

    tradesStore.setDateFilter(
      d.startOf('day').toISOString(),
      d.endOf('day').toISOString()
    );
  };

  const getCountsByRange = (range: DateRangeType) => {
    const counts = tradesStore.totalCountByDate[range];
    return {
      totalCount: counts?.totalCount || 0,
      netPosition: counts?.netPosition || 0,
    };
  };

  function formatTakes(value: number): string {
    if (value === 0) return `0 тейков`;

    const absValue = Math.abs(value);
    const sign = value > 0 ? '+' : '-';

    let suffix = 'тейков'; // default

    if (absValue % 10 === 1 && absValue % 100 !== 11) {
      suffix = 'тейк';
    } else if (
      [2, 3, 4].includes(absValue % 10) &&
      ![12, 13, 14].includes(absValue % 100)
    ) {
      suffix = 'тейка';
    }

    return `${sign}${absValue} ${suffix}`;
  }

  function capitalizeFirstLetter(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const renderButton = (range: DateRangeType, label: string) => {
    const counts = getCountsByRange(range);
    const isActive = selectedRange === range;

    return (
      <ButtonFilter
        key={range}
        $active={isActive}
        onClick={() => handleRangeClick(range)}
      >
        <TextButton value={counts.netPosition}>
          {isActive && <span />}
          {label}
        </TextButton>
        <BlockTake value={counts.netPosition}>
          {formatTakes(counts.netPosition)}
        </BlockTake>
        <TotalCount>{counts.totalCount}</TotalCount>
      </ButtonFilter>
    );
  };

  return (
    <ContainerFilter>
      <ButtonGroup>
        <ButtonGroup>
          {renderButton('today', 'Сегодня')}
          {renderButton('yesterday', 'Вчера')}
          {renderButton('week', 'Неделя')}
          {renderButton('month', capitalizeFirstLetter(dayjs().format('MMMM')))}
          {renderButton('all', 'Все время')}
        </ButtonGroup>
      </ButtonGroup>
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
        <IconButtonCalendar onClick={handleCalendarOpen}>
          <CalendarTodayIcon />
        </IconButtonCalendar>
        <Popper
          open={calendarOpen}
          anchorEl={anchorEl}
          placement="bottom-start"
          style={{ zIndex: 99999 }}
        >
          <ClickAwayListener onClickAway={() => setCalendarOpen(false)}>
            <Paper style={{ padding: 8 }}>
              <DateCalendar onChange={handleCustomDateChange} />
            </Paper>
          </ClickAwayListener>
        </Popper>
      </LocalizationProvider>
    </ContainerFilter>
  );
});

export default DateFilter;

const ContainerFilter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  ${device.mobile} {
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  ${device.mobile} {
    flex-direction: column;
    gap: 10px;
  }
`;

const ButtonFilter = styled.button<{ $active?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 3px;
  background: #f0f5f4;
  border-radius: 6px;
  width: 96px;
  height: 40px;
  padding: 4.5px 5px 4.5px 10px;
  position: relative;
  justify-content: center;
  white-space: nowrap;
  border: ${({ $active }) => ($active ? '1px solid #329A85' : 'none')};
`;

const TextButton = styled.div<{ value: number }>`
  display: flex;
  color: #1f2423;
  font-weight: 500;
  font-size: 14px;
  line-height: 100%;
  align-items: center;
  gap: 3px;
  & > span {
    width: 5px;
    height: 5px;
    min-width: 5px;
    min-height: 5px;
    border-radius: 50%;
    background: ${({ value }) =>
      value > 0 ? '#329A85' : value < 0 ? '#E25E42' : '#A2A6A5'};
  }
`;

const TotalCount = styled.div`
  display: flex;
  color: #a2a6a5;
  font-weight: 500;
  font-size: 9px;
  line-height: 100%;
  background: #f0f5f4;
  border-radius: 4px;
  padding: 2px 4px;
  position: absolute;
  right: -5px;
  top: -5px;
`;

const BlockTake = styled.div<{ value: number }>`
  display: flex;
  font-weight: 500;
  font-size: 9px;
  line-height: 100%;
  color: ${({ value }) =>
    value > 0 ? '#329A85' : value < 0 ? '#E25E42' : '#A2A6A5'};
`;

const IconButtonCalendar = styled(IconButton)`
  width: 40px;
  height: 40px;
  background: #f0f5f4;
  padding: 12px;
  border-radius: 6px;
  & svg {
    width: 16px;
    height: 16px;
  }
`;

import { NextResponse } from 'next/server';
import {
  availableStrategies,
  Trade,
  TradeAmount,
  TradeDate,
  TradeDeposit,
  TradeInstrument,
  TradeResult,
  TradeTakeProfit,
  availableTradeTypes,
} from '@/stores/tradesStore';

// Генерируем mock данные
const generateMockTrades = (): Trade[] => {
  const instruments: TradeInstrument[] = [
    { base: 'BTC', position: 'LONG' },
    { base: 'BTC', position: 'SHORT' },
    { base: 'TON', position: 'LONG' },
    { base: 'TON', position: 'SHORT' },
    { base: 'GRIFFAIN', position: 'LONG' },
    { base: 'GRIFFAIN', position: 'SHORT' },
    { base: 'POPCAT', position: 'LONG' },
    { base: 'POPCAT', position: 'SHORT' },
    { base: 'DOGECOIN', position: 'LONG' },
    { base: 'DOGECOIN', position: 'SHORT' },
    { base: 'PEPE1000', position: 'LONG' },
    { base: 'PEPE1000', position: 'SHORT' },
  ];

  return Array.from({ length: 100 }, (_, i) => {
    const instrument =
      instruments[Math.floor(Math.random() * instruments.length)];
    const isLong = instrument.position === 'LONG';

    // Генерация времени (дата + 1 час 5 минут)
    const randomDate = new Date(Date.now() - Math.random() * 10000000000);
    const dateString = randomDate.toISOString().split('T')[0];
    const timeString = '1 час 5 минут';

    const randomTradeType =
      availableTradeTypes[
        Math.floor(Math.random() * availableTradeTypes.length)
      ];

    // Итог зависит от позиции
    const result: TradeResult = {
      value: isLong ? 100 : -100,
      take: isLong ? 1 : -1,
    };

    // Фиксированные значения
    const amount: TradeAmount = {
      value: 750,
      multiplier: 'x2',
    };

    const takeProfit: TradeTakeProfit = {
      value: 1.0838,
      ratio: '19 к 1',
    };

    const deposit: TradeDeposit = {
      amount: '100 000',
      multiplier: 1,
    };

    const date: TradeDate = {
      date: dateString,
      time: timeString,
    };

    return {
      id: `${(i + 1).toString().padStart(5, '0')}`,
      date: date,
      symbol: instrument,
      type: isLong ? 'buy' : 'sell',
      quantity: 305.08,
      price: 0.182,
      status: Math.random() > 0.2 ? 'completed' : 'pending',
      result: result,
      peak: 100,
      entryPrice: 0.182,
      stopLoss: 0.172,
      amount: amount,
      takeProfit: takeProfit,
      strategy:
        availableStrategies[
          Math.floor(Math.random() * availableStrategies.length)
        ],
      deposit: deposit,
      chart: '/icons/schedule.svg',
      rating: parseFloat((Math.random() * 4.9 + 0.1).toFixed(1)),
      tradeType: randomTradeType,
    };
  });
};
const mockTrades = generateMockTrades();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '0');
  const limit = parseInt(searchParams.get('limit') || '10');

  const startDateParam = searchParams.get('startDate');
  const endDateParam = searchParams.get('endDate');
  const coinsParam = searchParams.get('coins');
  const positionsParam = searchParams.get('positions');
  const typesParam = searchParams.get('types');
  const statusesParam = searchParams.get('statuses');
  const strategiesParam = searchParams.get('strategies');
  const tradeTypesParam = searchParams.get('tradeTypes');

  // Фильтруем сделки по дате, если указаны параметры
  let filteredTrades = mockTrades;
  if (startDateParam || endDateParam) {
    const start = startDateParam ? new Date(startDateParam) : undefined;
    const end = endDateParam ? new Date(endDateParam) : undefined;

    filteredTrades = mockTrades.filter((trade) => {
      const tradeDate = new Date(trade.date.date);
      if (start && tradeDate < start) return false;
      if (end && tradeDate > end) return false;
      return true;
    });
  }

  // Фильтрация по монетам
  if (coinsParam) {
    const selectedCoins = coinsParam
      .split(',')
      .filter((coin) => coin.trim() !== '');
    if (selectedCoins.length > 0) {
      filteredTrades = filteredTrades.filter((trade) =>
        selectedCoins.includes(trade.symbol.base)
      );
    }
  }

  // Фильтрация по направлениям
  if (positionsParam) {
    const selectedPositions = positionsParam
      .split(',')
      .filter((pos) => pos.trim() !== '');
    if (selectedPositions.length > 0) {
      filteredTrades = filteredTrades.filter((trade) =>
        selectedPositions.includes(trade.symbol.position)
      );
    }
  }

  // Фильтрация по типам сделки
  if (typesParam) {
    const selectedTypes = typesParam
      .split(',')
      .filter((type) => type.trim() !== '');
    if (selectedTypes.length > 0) {
      filteredTrades = filteredTrades.filter((trade) =>
        selectedTypes.includes(trade.type)
      );
    }
  }

  // Фильтрация по статусам
  if (statusesParam) {
    const selectedStatuses = statusesParam
      .split(',')
      .filter((status) => status.trim() !== '');
    if (selectedStatuses.length > 0) {
      filteredTrades = filteredTrades.filter((trade) =>
        selectedStatuses.includes(trade.status)
      );
    }
  }

  // Фильтрация по стратегиям
  if (strategiesParam) {
    const selectedStrategies = strategiesParam
      .split(',')
      .filter((strategy) => strategy.trim() !== '');
    if (selectedStrategies.length > 0) {
      filteredTrades = filteredTrades.filter((trade) =>
        selectedStrategies.includes(trade.strategy)
      );
    }
  }

  // Фильтрация по типам торговли

  if (tradeTypesParam) {
    const selectedTradeTypes = tradeTypesParam
      .split(',')
      .filter((type) => type.trim() !== '');
    if (selectedTradeTypes.length > 0) {
      filteredTrades = filteredTrades.filter((trade) =>
        selectedTradeTypes.includes(trade.tradeType)
      );
    }
  }

  // Функция подсчета LONG/SHORT и netPosition
  const calcCounts = (trades: typeof mockTrades) => {
    const longCount = trades.filter((t) => t.symbol.position === 'LONG').length;
    const shortCount = trades.filter(
      (t) => t.symbol.position === 'SHORT'
    ).length;
    return {
      totalCount: trades.length,
      longCount,
      shortCount,
      netPosition: longCount - shortCount,
    };
  };

  const now = new Date();

  // Сегодня
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);

  // Вчера
  const startOfYesterday = new Date(now);
  startOfYesterday.setDate(now.getDate() - 1);
  startOfYesterday.setHours(0, 0, 0, 0);
  const endOfYesterday = new Date(now);
  endOfYesterday.setDate(now.getDate() - 1);
  endOfYesterday.setHours(23, 59, 59, 999);

  // Неделя
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - 7);
  startOfWeek.setHours(0, 0, 0, 0);

  // Месяц
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  startOfMonth.setHours(0, 0, 0, 0);

  // Считаем количество сделок и netPosition для каждой кнопки
  const totalCountByDate = {
    today: calcCounts(
      mockTrades.filter((t) => {
        const d = new Date(t.date.date);
        return d >= startOfToday && d <= endOfToday;
      })
    ),
    yesterday: calcCounts(
      mockTrades.filter((t) => {
        const d = new Date(t.date.date);
        return d >= startOfYesterday && d <= endOfYesterday;
      })
    ),
    week: calcCounts(
      mockTrades.filter((t) => {
        const d = new Date(t.date.date);
        return d >= startOfWeek && d <= endOfToday;
      })
    ),
    month: calcCounts(
      mockTrades.filter((t) => {
        const d = new Date(t.date.date);
        return d >= startOfMonth && d <= endOfToday;
      })
    ),
    all: calcCounts(mockTrades),
  };

  // Пагинация
  const startIndex = page * limit;
  const endIndex = startIndex + limit;
  const paginatedTrades = filteredTrades.slice(startIndex, endIndex);

  return NextResponse.json({
    trades: paginatedTrades,
    totalCount: filteredTrades.length,
    totalCountByDate,
  });
}

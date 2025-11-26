import { makeAutoObservable, runInAction } from 'mobx';

export const tableHeaders = [
  { id: 0, label: 'ID' },
  { id: 1, label: 'Дата входа' },
  { id: 2, label: 'Инструмент' },
  { id: 3, label: 'Итог, USDT' },
  { id: 4, label: 'Пик в %' },
  { id: 5, label: 'Цена входа' },
  { id: 6, label: 'Стоп лосс' },
  { id: 7, label: 'Кол-во монет' },
  { id: 8, label: 'На сумму, USDT' },
  { id: 9, label: 'Тейк' },
  { id: 10, label: 'Стратегия' },
  { id: 11, label: 'Депозит, % риска' },
  { id: 12, label: 'График' },
  { id: 13, label: 'Рейтинг' },
];
export const availableCoins = [
  'BTC',
  'TON',
  'GRIFFAIN',
  'POPCAT',
  'DOGECOIN',
  'PEPE1000',
] as const;
export const availablePositions = ['LONG', 'SHORT'] as const;
export const availableTypes = ['buy', 'sell'] as const;
export const availableStatuses = ['completed', 'pending'] as const;
export const availableStrategies = [
  'Скользящие средние',
  'Отбой от уровня',
  'Пробой уровня',
];

export const availableTradeTypes = [
  'SPOT',
  'MARGIN',
  'FUTURES',
  'ARBITRAGE',
  'SCALPING',
  'SWING',
] as const;

export type CoinType = (typeof availableCoins)[number];
export type TradeType = (typeof availableTradeTypes)[number];

export interface TradeInstrument {
  base: CoinType;
  position: 'LONG' | 'SHORT';
}

export interface TradeResult {
  value: 100 | -100;
  take: 1 | -1;
}

export interface TradeAmount {
  value: 750;
  multiplier: 'x2';
}

export interface TradeTakeProfit {
  value: 1.0838;
  ratio: '19 к 1';
}

export interface TradeDeposit {
  amount: '100 000';
  multiplier: 1;
}

export interface TradeDate {
  date: string;
  time: string;
}

export interface Trade {
  id: string;
  date: TradeDate;
  symbol: TradeInstrument;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  status: 'completed' | 'pending';
  result: TradeResult;
  peak: number;
  entryPrice: number;
  stopLoss: number;
  amount: TradeAmount;
  takeProfit: TradeTakeProfit;
  strategy: string;
  deposit: TradeDeposit;
  chart: string;
  rating: number;
  tradeType: TradeType;
}

interface TradesFilters {
  startDate?: string;
  endDate?: string;
  coins?: string[];
  positions?: ('LONG' | 'SHORT')[];
  types?: ('buy' | 'sell')[];
  statuses?: ('completed' | 'pending')[];
  strategies?: string[];
  tradeTypes?: string[];
}

class TradesStore {
  trades: Trade[] = [];
  totalCount: number = 0;
  page: number = 0;
  rowsPerPage: number = 10;
  loading: boolean = false;
  error: string | null = null;
  totalCountByDate: Record<
    string,
    {
      totalCount: number;
      longCount: number;
      shortCount: number;
      netPosition: number;
    }
  > = {};
  filters: TradesFilters = {};

  constructor() {
    makeAutoObservable(this);
  }

  async fetchTrades() {
    this.loading = true;
    this.error = null;
    try {
      const params = new URLSearchParams({
        page: this.page.toString(),
        limit: this.rowsPerPage.toString(),
      });

      if (this.filters.startDate)
        params.append('startDate', this.filters.startDate);

      if (this.filters.endDate) params.append('endDate', this.filters.endDate);

      if (this.filters.coins && this.filters.coins.length > 0)
        params.append('coins', this.filters.coins.join(','));

      if (this.filters.positions && this.filters.positions.length > 0)
        params.append('positions', this.filters.positions.join(','));
      if (this.filters.types && this.filters.types.length > 0)
        params.append('types', this.filters.types.join(','));
      if (this.filters.statuses && this.filters.statuses.length > 0)
        params.append('statuses', this.filters.statuses.join(','));
      if (this.filters.strategies && this.filters.strategies.length > 0)
        params.append('strategies', this.filters.strategies.join(','));

      if (this.filters.tradeTypes && this.filters.tradeTypes.length > 0)
        params.append('tradeTypes', this.filters.tradeTypes.join(','));

      const response = await fetch(`/api/trades?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch trades');

      const data = await response.json();

      runInAction(() => {
        this.trades = data.trades;
        this.totalCount = data.totalCount;
        this.totalCountByDate = data.totalCountByDate;
        this.loading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.error = error instanceof Error ? error.message : 'Unknown error';
        this.loading = false;
      });
    }
  }

  // Установка фильтров по датам
  setDateFilter(startDate?: string, endDate?: string) {
    this.filters = {
      startDate,
      endDate,
      coins: [],
      positions: [],
      types: [],
      statuses: [],
      strategies: [],
    };
    this.page = 0;
    this.fetchTrades();
  }

  // Установка фильтра по монетам
  setCoinFilter(coins: string[]) {
    this.filters = {
      ...this.filters,
      coins,
    };
    this.page = 0;
    this.fetchTrades();
  }

  setPositionFilter(positions: ('LONG' | 'SHORT')[]) {
    this.filters = {
      ...this.filters,
      positions,
    };
    this.page = 0;
    this.fetchTrades();
  }

  setTypeFilter(types: ('buy' | 'sell')[]) {
    this.filters = {
      ...this.filters,
      types,
    };
    this.page = 0;
    this.fetchTrades();
  }

  setStatusFilter(statuses: ('completed' | 'pending')[]) {
    this.filters = {
      ...this.filters,
      statuses,
    };
    this.page = 0;
    this.fetchTrades();
  }

  setStrategyFilter(strategies: string[]) {
    this.filters = {
      ...this.filters,
      strategies,
    };
    this.page = 0;
    this.fetchTrades();
  }

  setTradeTypeFilter(tradeTypes: string[]) {
    this.filters = {
      ...this.filters,
      tradeTypes,
    };
    this.page = 0;
    this.fetchTrades();
  }

  updateTrade(id: string, patch: Partial<Trade>) {
    const index = this.trades.findIndex((t) => t.id === id);
    if (index === -1) return;

    this.trades[index] = { ...this.trades[index], ...patch };
  }
}

export default TradesStore;

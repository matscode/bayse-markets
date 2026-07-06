// Bayse API Response Types

export interface Event {
  id: string;
  slug: string;
  title: string;
  category: string;
  type: string;
  engine: string;
  status: 'open' | 'closed' | 'resolved';
  openingDate: string;
  closingDate: string;
  resolutionDate?: string;
  assetSymbolPair?: string;
  eventThreshold?: number;
  seriesSlug?: string;
  imageUrl?: string;
  liquidity: number;
  totalVolume: number;
  totalOrders: number;
  supportedCurrencies: string[];
  userWatchlisted: boolean;
  markets: Market[];
}

export interface Market {
  id: string;
  title: string;
  status: string;
  outcome1Id: string;
  outcome1Label: string;
  outcome1Price: number;
  outcome2Id: string;
  outcome2Label: string;
  outcome2Price: number;
  yesBuyPrice: number;
  noBuyPrice: number;
  feePercentage: number;
  marketThreshold?: number;
  rules?: string;
  totalOrders: number;
  imageUrl?: string;
  image128Url?: string;
}

export interface Ticker {
  marketId: string;
  outcome: 'YES' | 'NO';
  lastPrice: number;
  bestBid: number;
  bestAsk: number;
  midPrice: number;
  spread: number;
  volume24h: number;
  high24h: number;
  low24h: number;
  priceChange24h: number;
  tradeCount24h: number;
  timestamp: string;
}

export interface PricePoint {
  outcome: 'YES' | 'NO';
  price: number;
  timestamp: string;
}

export interface OrderBookLevel {
  price: number;
  quantity: number;
  total: number;
}

export interface OrderBook {
  marketId: string;
  outcomeId: string;
  timestamp: string;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  lastTradedPrice?: number;
  lastTradedSide?: 'BUY' | 'SELL';
}

export interface Trade {
  id: string;
  marketId: string;
  outcome: string;
  price: number;
  size: number;
  createdAt: string;
}

export interface TradesResponse {
  data: Trade[];
  pagination: {
    page: number;
    size: number;
    totalCount: number;
    lastPage: number;
  };
}

export type TimePeriod = 'ALL' | '12H' | '24H' | '1W' | '1M';
export type Currency = 'USD' | 'NGN';

// Slimmed event type for dropdown/selector - only contains slug and title
export interface EventSummary {
  slug: string;
  title: string;
  category: string;
}

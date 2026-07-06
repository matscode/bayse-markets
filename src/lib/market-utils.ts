// Market data transformation utilities
// These pure functions are unit testable

import dayjs from 'dayjs';
import type { Ticker, Event } from './api-types';

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface TickerDisplayData {
  currentPrice: number;
  priceChange24h: number;
  priceChangePercent: number;
  volume24h: number;
  tradeCount24h: number;
  hasTickerData: boolean; // true if real ticker data, false if fallback
}

/**
 * Calculate Y-axis domain based on visible data
 * Returns decimal values for chart domain (0.5 = 50%, 1 = 100%)
 * - If max > 75%: use [0, 1] (100%)
 * - If max < 50% but > 25%: use [0, 0.5] (50%)
 * - Otherwise: use [0, 1] (100%)
 */
export function calculateYAxisDomain(data: ChartDataPoint[]): [number, number] {
  if (!data || data.length === 0) {
    return [0, 1];
  }

  const maxValue = Math.max(...data.map((d) => d.value));

  if (maxValue > 0.75) {
    return [0, 1];
  } else if (maxValue <= 0.75 && maxValue > 0.25) {
    return [0, 0.5];
  }

  return [0, 1];
}

/**
 * Format timestamp based on timeframe for X-axis labels using dayjs
 */
function formatTimestamp(timestamp: string, timePeriod: 'ALL' | '12H' | '24H' | '1W' | '1M'): string {
  const date = dayjs(timestamp);

  switch (timePeriod) {
    case '12H':
      // Show time only: "14:30"
      return date.format('HH:mm');
    case '24H':
      // Show day and time: "Mon 14:30"
      return date.format('ddd HH:mm');
    case '1W':
      // Show day and time: "Mon 14:30"
      return date.format('ddd HH:mm');
    case '1M':
      // Show month and day: "Jul 5"
      return date.format('MMM D');
    case 'ALL':
    default:
      // Show month and day: "Jul 5"
      return date.format('MMM D');
  }
}

/**
 * Subsample price history data for cleaner X-axis labels
 * Returns every Nth point based on timeframe
 */
function subsampleData<T>(data: T[], interval: number): T[] {
  if (data.length <= interval) return data;
  return data.filter((_, index) => index % interval === 0);
}

/**
 * Transform price history data into chart-compatible format
 */
export function transformPriceHistory(
  priceHistory: Record<string, Array<{ outcome: string; price: number; timestamp: string }>> | undefined,
  marketId: string | undefined,
  timePeriod: 'ALL' | '12H' | '24H' | '1W' | '1M' = '1W'
): ChartDataPoint[] {
  if (!priceHistory || !marketId) {
    return [];
  }

  const marketData = priceHistory[marketId] || [];

  // Determine subsample interval based on data size and timeframe
  const dataSize = marketData.length;
  let subsampleInterval = 1;

  if (timePeriod === '12H') {
    // 720 points -> show ~8-10 labels = every 80-90 points
    subsampleInterval = Math.ceil(dataSize / 8);
  } else if (timePeriod === '24H') {
    // 288 points -> show ~8 labels = every 36 points
    subsampleInterval = Math.ceil(dataSize / 8);
  } else if (timePeriod === '1W') {
    // 336 points -> show ~7 labels (one per day) = every 48 points
    subsampleInterval = Math.ceil(dataSize / 7);
  } else if (timePeriod === '1M') {
    // 240 points -> show ~10 labels (roughly every 3 days) = every 24 points
    subsampleInterval = Math.ceil(dataSize / 10);
  } else {
    // ALL - let it be whatever
    subsampleInterval = Math.ceil(dataSize / 10);
  }

  return subsampleData(marketData, subsampleInterval).map((point) => ({
    date: formatTimestamp(point.timestamp, timePeriod),
    value: point.price,
  }));
}

/**
 * Transform ticker data into display-ready format
 * Falls back to event data when ticker is unavailable
 */
export function transformTickerData(
  ticker: Ticker | undefined,
  event: Event | undefined
): TickerDisplayData {
  // Check if we have real ticker data
  const hasTickerData = ticker !== undefined && ticker !== null;

  // Use ticker data if available, otherwise fall back to event market data
  const currentPrice = ticker?.lastPrice || event?.markets?.[0]?.outcome1Price || 0;
  const priceChange24h = ticker?.priceChange24h ?? 0;

  // Calculate percentage change only if we have valid ticker data with spread
  const previousPrice = currentPrice - priceChange24h;
  const priceChangePercent = (hasTickerData && previousPrice > 0 && (ticker?.spread ?? 0) > 0)
    ? (priceChange24h / previousPrice) * 100
    : 0;

  const volume24h = ticker?.volume24h || event?.totalVolume || 0;
  const tradeCount24h = ticker?.tradeCount24h || event?.totalOrders || 0;

  return {
    currentPrice,
    priceChange24h,
    priceChangePercent,
    volume24h,
    tradeCount24h,
    hasTickerData,
  };
}

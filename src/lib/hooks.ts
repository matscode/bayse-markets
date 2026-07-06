// TanStack Query hooks for Bayse API
// Documentation: https://tanstack.com/query/latest/docs/framework/react/overview

import { useQuery } from '@tanstack/react-query';
import { bayseApi } from './api-client';
import { APP_CONFIG } from './config';
import type { Event, Ticker, OrderBook, TradesResponse, TimePeriod, EventSummary } from './api-types';

// Hook for fetching event by slug
export function useEvent(slug: string) {
  return useQuery<Event>({
    queryKey: ['event', slug, APP_CONFIG.currency],
    queryFn: () => bayseApi.getEventBySlug(slug, APP_CONFIG.currency),
    enabled: !!slug, // Only fetch if slug is provided
  });
}

// Hook for fetching ticker (with polling)
export function useTicker(marketId: string, outcome: 'YES' | 'NO') {
  return useQuery<Ticker>({
    queryKey: ['ticker', marketId, outcome],
    queryFn: () => bayseApi.getTicker(marketId, outcome),
    enabled: !!marketId,
    refetchInterval: APP_CONFIG.polling.ticker, // Poll every 3 seconds
  });
}

// Hook for fetching order book (with polling)
export function useOrderBook(outcomeIds: string[]) {
  return useQuery<OrderBook[]>({
    queryKey: ['orderBook', outcomeIds, APP_CONFIG.orderBook.depth, APP_CONFIG.currency],
    queryFn: () => bayseApi.getOrderBook(outcomeIds, APP_CONFIG.orderBook.depth, APP_CONFIG.currency),
    enabled: outcomeIds.length > 0, // Only fetch if outcomeIds are provided
    refetchInterval: APP_CONFIG.polling.orderBook, // Poll every 3 seconds
  });
}

// Hook for fetching trades (with polling)
export function useTrades(marketId: string, page: number = 1) {
  return useQuery<TradesResponse>({
    queryKey: ['trades', marketId, page, APP_CONFIG.trades.pageSize],
    queryFn: () => bayseApi.getTrades(marketId, page, APP_CONFIG.trades.pageSize),
    enabled: !!marketId,
    refetchInterval: APP_CONFIG.polling.trades, // Poll every 10 seconds
  });
}

// Hook for fetching price history (no polling - static data)
export function usePriceHistory(
  eventId: string,
  timePeriod: TimePeriod = '24H',
  marketId?: string,
  outcome?: 'YES' | 'NO'
) {
  return useQuery<Record<string, Array<{ outcome: string; price: number; timestamp: string }>>>({
    queryKey: ['priceHistory', eventId, timePeriod, marketId, outcome],
    queryFn: () => bayseApi.getPriceHistory(eventId, timePeriod, marketId, outcome),
    enabled: !!eventId,
    // No refetchInterval - only fetches on mount or when timePeriod changes
  });
}

// Hook for listing events - fetches slimmed events from local proxy
export function useEvents() {
  return useQuery<{ data: EventSummary[] }>({
    queryKey: ['events'],
    queryFn: async () => {
      const response = await fetch('/api/events');
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      return response.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes - events don't change frequently
  });
}

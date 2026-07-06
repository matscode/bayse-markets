// Bayse API Client for read-only operations
import type {
  Event,
  Ticker,
  OrderBook,
  TradesResponse,
  TimePeriod,
  Currency,
} from './api-types';
import { BAYSE_BASE_PATH } from './config';

class BayseApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string
  ) {
    super(message);
    this.name = 'BayseApiError';
  }
}

async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const publicKey = process.env.NEXT_PUBLIC_BAYSE_PUBLIC_KEY;

  if (!publicKey) {
    throw new BayseApiError(
      'API key not configured. Set NEXT_PUBLIC_BAYSE_PUBLIC_KEY in your environment.',
      401
    );
  }

  const url = `${BAYSE_BASE_PATH}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'X-Public-Key': publicKey,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new BayseApiError(
      errorData.message || `API Error: ${response.status}`,
      response.status,
      errorData.code
    );
  }

  return response.json();
}

// API Endpoints
export const bayseApi = {
  // Get event by slug
  async getEventBySlug(
    slug: string,
    currency: Currency = 'USD'
  ): Promise<Event> {
    return fetchWithAuth<Event>(
      `/v1/pm/events/slug/${slug}?currency=${currency}`
    );
  },

  // Get ticker for a market
  async getTicker(
    marketId: string,
    outcome: 'YES' | 'NO'
  ): Promise<Ticker> {
    return fetchWithAuth<Ticker>(
      `/v1/pm/markets/${marketId}/ticker?outcome=${outcome}`
    );
  },

  // Get order book for outcomes
  async getOrderBook(
    outcomeIds: string[],
    depth: number = 10,
    currency: Currency = 'USD'
  ): Promise<OrderBook[]> {
    const outcomeParam = outcomeIds.map((id) => `outcomeId[]=${id}`).join('&');
    return fetchWithAuth<OrderBook[]>(
      `/v1/pm/books?${outcomeParam}&depth=${depth}&currency=${currency}`
    );
  },

  // Get trades for a market
  async getTrades(
    marketId: string,
    page: number = 1,
    size: number = 50
  ): Promise<TradesResponse> {
    return fetchWithAuth<TradesResponse>(
      `/v1/pm/trades?marketId=${marketId}&page=${page}&size=${size}`
    );
  },

  // Get price history for an event
  async getPriceHistory(
    eventId: string,
    timePeriod: 'ALL' | '12H' | '24H' | '1W' | '1M' = '1W',
    marketId?: string,
    outcome?: 'YES' | 'NO'
  ): Promise<Record<string, Array<{ outcome: string; price: number; timestamp: string }>>> {
    // "ALL" means don't pass timePeriod to get all available data
    const baseUrl = `/v1/pm/events/${eventId}/price-history`;
    const params = new URLSearchParams();
    
    if (timePeriod !== 'ALL') {
      params.set('timePeriod', timePeriod);
    }
    if (marketId) {
      params.append('marketId[]', marketId);
    }
    if (outcome) {
      params.set('outcome', outcome);
    }
    
    const queryString = params.toString();
    const url = queryString ? `${baseUrl}?${queryString}` : baseUrl;
    const data = await fetchWithAuth<{
      eventId: string;
      eventTitle: string;
      markets: Array<{
        marketId: string;
        title: string;
        priceHistory: Array<{ e: number; p: number }>;
      }>;
    }>(url);

    // Transform API response to expected format
    // API returns: { eventId, eventTitle, markets: [{ marketId, title, priceHistory: [{e, p}] }] }
    // We need: Record<marketId, [{ outcome, price, timestamp }]>
    const result: Record<string, Array<{ outcome: string; price: number; timestamp: string }>> = {};

    for (const market of data.markets) {
      result[market.marketId] = market.priceHistory.map((point) => ({
        outcome: outcome || 'YES', // API doesn't return outcome per point, use selected or default
        price: point.p,
        timestamp: new Date(point.e).toISOString(),
      }));
    }

    return result;
  },

  // List events with pagination
  async listEvents(params: {
    page?: number;
    size?: number;
    category?: string;
    status?: string;
    currency?: Currency;
    trending?: boolean;
  }) {
    const searchParams = new URLSearchParams();
    if (params.page) searchParams.set('page', params.page.toString());
    if (params.size) searchParams.set('size', params.size.toString());
    if (params.category) searchParams.set('category', params.category);
    if (params.status) searchParams.set('status', params.status);
    if (params.currency) searchParams.set('currency', params.currency);
    if (params.trending) searchParams.set('trending', 'true');

    return fetchWithAuth<{ data: Event[]; pagination: { page: number; size: number; totalCount: number; lastPage: number } }>(
      `/v1/pm/events?${searchParams.toString()}`
    );
  },
};

export { BayseApiError };

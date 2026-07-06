// Bayse App Configuration
// Documentation: https://docs.bayse.markets/

import type { Currency } from './api-types';

// API Configuration - unique base path for proxy
export const BAYSE_BASE_PATH = '/bayse-api';
export const BAYSE_API_URL = 'https://relay.bayse.markets';

// Detect if running in development
const isDev = process.env.NODE_ENV === 'development';

// Polling intervals (longer in dev to avoid rate limits)
const POLLING_INTERVAL = isDev ? 30000 : 3000; // Dev: 30s, Prod: 3s

// Currency settings - change here to update app-wide
export const APP_CONFIG = {
  currency: 'USD' as Currency, // Options: 'USD' | 'NGN'
  
  // Polling intervals (in milliseconds)
  polling: {
    ticker: POLLING_INTERVAL,
    orderBook: POLLING_INTERVAL,
    trades: isDev ? 60000 : 10000, // Dev: 60s, Prod: 10s
  },
  
  // Order book depth
  orderBook: {
    depth: 10, // Number of price levels to show
  },
  
  // Trades pagination
  trades: {
    pageSize: 50, // Number of trades per page
  },
} as const;

// Time period options for charts - ordered shortest to longest
export const TIME_PERIODS = ['12H', '24H', '1W', '1M', 'ALL'] as const;
export type TimePeriodOption = typeof TIME_PERIODS[number];

// Type for app config
export type AppConfig = typeof APP_CONFIG;

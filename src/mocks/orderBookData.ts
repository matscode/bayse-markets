export interface OrderBookEntry {
  price: number;
  shares: number;
  totalAmount: number;
}

export interface OrderBookData {
  asks: OrderBookEntry[];
  bids: OrderBookEntry[];
  lastTradedPrice: {
    price: number;
    type: string;
  };
  spread: number;
}

export const orderBookMockData: OrderBookData = {
  asks: [
    { price: 81, shares: 11463, totalAmount: 10228382.87 },
    { price: 77, shares: 13847, totalAmount: 1293382.84 },
    { price: 69, shares: 583, totalAmount: 128382.55 },
    { price: 67, shares: 3485, totalAmount: 84384.48 },
    { price: 65, shares: 463, totalAmount: 28384.00 },
  ],
  bids: [
    { price: 75, shares: 847, totalAmount: 54382.00 },
    { price: 72, shares: 405, totalAmount: 124382.00 },
    { price: 66, shares: 2948, totalAmount: 544382.00 },
    { price: 61, shares: 4847, totalAmount: 1454382.00 },
    { price: 59, shares: 11203, totalAmount: 3454382.00 },
  ],
  lastTradedPrice: {
    price: 65,
    type: 'buy',
  },
  spread: 5.0,
};

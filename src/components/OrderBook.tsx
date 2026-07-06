import { orderBookMockData, OrderBookEntry } from '../mocks/orderBookData';

export default function OrderBook() {
  const { asks, bids, lastTradedPrice, spread }: { asks: OrderBookEntry[]; bids: OrderBookEntry[]; lastTradedPrice: { price: number; type: string; }; spread: number; } = orderBookMockData;

  // Sort asks in ascending order of price and bids in descending order of price
  const sortedAsks = [...asks].sort((a, b) => a.price - b.price);
  const sortedBids = [...bids].sort((a, b) => b.price - a.price);

  // Calculate cumulative shares for asks
  const asksWithCumulative = sortedAsks.reduce((acc: (OrderBookEntry & { cumulativeShares: number })[], ask) => {
    const cumulativeShares = (acc.length > 0 ? acc[acc.length - 1].cumulativeShares : 0) + ask.shares;
    acc.push({ ...ask, cumulativeShares });
    return acc;
  }, []);

  // Calculate cumulative shares for bids
  const bidsWithCumulative = sortedBids.reduce((acc: (OrderBookEntry & { cumulativeShares: number })[], bid) => {
    const cumulativeShares = (acc.length > 0 ? acc[acc.length - 1].cumulativeShares : 0) + bid.shares;
    acc.push({ ...bid, cumulativeShares });
    return acc;
  }, []);

  // Determine max cumulative shares for scaling depth bars
  const maxCumulativeShares = Math.max(
    asksWithCumulative.length > 0 ? asksWithCumulative[asksWithCumulative.length - 1].cumulativeShares : 0,
    bidsWithCumulative.length > 0 ? bidsWithCumulative[bidsWithCumulative.length - 1].cumulativeShares : 0
  );

  // Best bid and ask
  const bestBid = sortedBids.length > 0 ? sortedBids[0].price : 0;
  const bestAsk = sortedAsks.length > 0 ? sortedAsks[0].price : 0;

  // Midpoint calculation
  const midpoint = (bestBid + bestAsk) / 2;

  return (
    <div className="bg-white p-6 rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <h2 className="text-lg font-semibold text-gray-800">Order Book</h2>
          <span className="ml-2 text-blue-500 cursor-pointer">?</span>
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 15l7-7 7 7"
            ></path>
          </svg>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-4">
        <button className="px-4 py-2 border border-blue-500 text-blue-500 rounded-md text-sm font-medium">
          Yes Offers
        </button>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium">
          No Offers
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-3 text-xs font-medium text-gray-500 uppercase border-b border-gray-200 py-2 mb-2">
        <div className="col-span-1"></div> {/* Empty for the icon */}
        <div className="text-left">Their Price</div>
        <div className="text-right">Shares</div>
        <div className="text-right">Total Amount</div>
      </div>

      {/* Asks */}
      {asksWithCumulative.map((ask, index) => (
        <div
          key={index}
          className="grid grid-cols-3 text-sm py-1 relative"
        >
          <div
            className="absolute inset-0 bg-red-50 opacity-50"
            style={{
              width: `${(ask.cumulativeShares / maxCumulativeShares) * 100}%`,
            }}
          ></div>
          <div className="col-span-1 relative z-10"></div>
          <div className="text-left text-red-600 relative z-10">₦{ask.price}</div>
          <div className="text-right relative z-10">{ask.shares.toLocaleString()}</div>
          <div className="text-right text-gray-700 relative z-10">
            ₦{ask.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      ))}

      {/* Best Bid/Ask, Spread & Midpoint */}
      <div className="flex justify-between items-center text-sm py-2 border-t border-b border-gray-200 my-2">
        <p className="text-gray-600">
          Best Bid: <span className="text-green-600 font-medium">₦{bestBid}</span>
        </p>
        <p className="text-gray-600">
          Best Ask: <span className="text-red-600 font-medium">₦{bestAsk}</span>
        </p>
        <p className="text-gray-600">
          Spread: <span className="text-blue-600 font-medium">₦{spread.toFixed(1)}</span>
        </p>
        <p className="text-gray-600">
          Midpoint: <span className="text-gray-800 font-medium">₦{midpoint.toFixed(1)}</span>
        </p>
      </div>

      {/* Bids */}
      {bidsWithCumulative.map((bid, index) => (
        <div
          key={index}
          className="grid grid-cols-3 text-sm py-1 relative"
        >
          <div
            className="absolute inset-0 bg-green-50 opacity-50"
            style={{
              width: `${(bid.cumulativeShares / maxCumulativeShares) * 100}%`,
            }}
          ></div>
          <div className="col-span-1 relative z-10"></div>
          <div className="text-left text-green-600 relative z-10">₦{bid.price}</div>
          <div className="text-right relative z-10">{bid.shares.toLocaleString()}</div>
          <div className="text-right text-gray-700 relative z-10">
            ₦{bid.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      ))}

      {/* Last Traded Price */}
      <div className="flex justify-between items-center text-sm py-2 border-t border-gray-200 mt-2">
        <p className="text-gray-600">
          Last Traded Price:{" "}
          <span className="text-green-600 font-medium">
            ₦{lastTradedPrice.price} ({lastTradedPrice.type})
          </span>
        </p>
      </div>
    </div>
  );
}

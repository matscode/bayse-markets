/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { useEvent, useTicker, usePriceHistory } from "../lib/hooks";
import { transformPriceHistory, transformTickerData } from "../lib/market-utils";
import { TIME_PERIODS } from "../lib/config";
import { formatClosingDate } from "../lib/utils";
import Button from "./Button";
import Image from "next/image";
import MarketHeaderChart from "./MarketHeaderChart";
import type { TimePeriod } from "../lib/api-types";

interface MarketHeaderProps {
  eventSlug: string;
}

export default function MarketHeader({ eventSlug }: MarketHeaderProps) {
  // State for selected outcome and time period
  const [selectedOutcome, setSelectedOutcome] = useState<'YES' | 'NO'>('YES');
  const [selectedTimePeriod, setSelectedTimePeriod] = useState<TimePeriod>('1W');
  const [copied, setCopied] = useState(false);

  // Fetch event data
  const { data: event, isLoading: eventLoading, error: eventError, refetch: refetchEvent } = useEvent(eventSlug);

  // Get the selected market from the event
  const selectedMarket = event?.markets?.[0];
  const marketId = selectedMarket?.id;

  // Fetch ticker data for the selected outcome
  const { data: ticker, isLoading: tickerLoading, error: tickerError, refetch: refetchTicker } = useTicker(
    marketId || '',
    selectedOutcome
  );

  // Fetch price history for the selected time period
  const { data: priceHistory, isLoading: historyLoading, error: historyError, refetch: refetchHistory } = usePriceHistory(
    event?.id || '',
    selectedTimePeriod,
    marketId,
    selectedOutcome
  );

  // Transform price history to chart format
  const chartData = transformPriceHistory(priceHistory, marketId, selectedTimePeriod);

  // Transform ticker data
  const { currentPrice, priceChange24h, priceChangePercent, volume24h, tradeCount24h, hasTickerData } = transformTickerData(ticker, event);

  // Determine trend direction (only meaningful if price actually changed)
  const isPositiveTrend = hasTickerData && priceChange24h > 0;
  const isNegativeTrend = hasTickerData && priceChange24h < 0;
  const hasTrend = isPositiveTrend || isNegativeTrend;

  // Loading state
  if (eventLoading) {
    return (
      <div className="bg-white p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-24 bg-gray-200 rounded"></div>
          <div className="h-12 w-3/4 bg-gray-200 rounded"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (eventError || !event) {
    return (
      <div className="bg-white p-6">
        <div className="text-center py-12">
          <p className="text-red-500 mb-4">Failed to load market data</p>
          <Button onClick={() => refetchEvent()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-6">
      {/* Go back link */}
      <button className="flex items-center mb-6">
        <img
          src="/assets/images/Arrow-Right.svg"
          alt="Go back"
          className="bg-gray-200 p-1 rounded-full"
        />
        <span className="ml-2 text-sm font-medium text-gray-600">Go back</span>
      </button>

      {/* Market Info (Image, Title, Action Buttons) */}
      <div className="flex flex-col space-y-6">
        <div className="flex items-center space-x-7 w-full">
          <img
            src={event.imageUrl || "/assets/images/placeholder.png"}
            alt={event.title}
            className="w-21 h-21 rounded-lg object-cover shrink-0"
          />

          <h1 className="text-xl font-bold text-[#032B69] grow">
            {event.title}
          </h1>

          <div className="flex items-center space-x-1">
            <Button variant={"transparent"} className="px-2">
              <img
                src="/assets/images/bookmark-trade.svg"
                alt="Bookmark"
                className="w-5 h-5"
              />
            </Button>
            <Button
              variant={"transparent"}
              className="px-2"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? (
                <span className="text-xs text-green-600">Copied!</span>
              ) : (
                <img
                  src="/assets/images/share.svg"
                  alt="Share"
                  className="w-5 h-5"
                />
              )}
            </Button>
          </div>
        </div>

        <section>
          <div className="flex items-center p-1.5 bg-[#F2F5FD] rounded-lg inline-block">
            <Button
              variant={selectedOutcome === "YES" ? "inverted" : "transparent"}
              size="sm"
              rounded={"sm"}
              onClick={() => setSelectedOutcome("YES")}
            >
              {selectedMarket?.outcome1Label || "Yes"}
            </Button>
            <Button
              variant={selectedOutcome === "NO" ? "inverted" : "transparent"}
              size="sm"
              rounded={"sm"}
              onClick={() => setSelectedOutcome("NO")}
            >
              {selectedMarket?.outcome2Label || "No"}
            </Button>
          </div>
        </section>

        {/* Price, Percentage, and Bayse Watermark */}
        <div className="flex items-baseline justify-between mb-6">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-bold text-blue-600">
                {(currentPrice * 100).toFixed(0)}%
              </span>

              <div className="flex items-center">
                {hasTickerData ? (
                  <>
                    {hasTrend && (
                      <img
                        src={
                          isPositiveTrend
                            ? "/assets/images/trend-arrow-up.svg"
                            : "/assets/images/trend-arrow-down.svg"
                        }
                        alt="Trend"
                      />
                    )}
                    <span className="ml-1">
                      <span
                        className={`text-sm font-medium ${isPositiveTrend ? "text-green-600" : isNegativeTrend ? "text-red-600" : "text-gray-500"}`}
                      >
                        {Math.abs(priceChangePercent).toFixed(1)}%
                      </span>{" "}
                      <span className="text-xs text-gray-500">today</span>
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-gray-400">No trend data</span>
                )}
              </div>
            </div>

            <p className="text-[10px] text-gray-500 uppercase tracking-[.25em]">
              Chance
            </p>
          </div>

          <Image
            src="/assets/images/bayse-watermark.png"
            alt="Bayse"
            width={123}
            height={30}
          />
        </div>

        {/* Chart Visualization */}
        <MarketHeaderChart
          data={chartData}
          loading={historyLoading}
          error={historyError?.message}
        />

        {/* Time Period Tabs */}
        <div className="my-8 text-center">
          <nav className="flex gap-x-4 border border-gray-200 mx-auto inline-flex p-3 rounded-sm">
            {TIME_PERIODS.map((period) => (
              <button
                key={period}
                onClick={() => setSelectedTimePeriod(period)}
                className={`py-1 px-2 text-sm ${
                  period === selectedTimePeriod
                    ? "text-white bg-[#032B69] font-bold rounded-md"
                    : "text-gray-400 hover:text-gray-700 font-medium"
                }`}
              >
                {period}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Stats Bar */}
        <div className="flex justify-center items-center text-sm text-gray-600 bg-[#fcfcfe] border-y border-[#F2F4F8] py-4 px-22 divide-x divide-[#F2F4F8]">
          <div className="flex flex-1 justify-center items-center space-x-1">
            <img src="/assets/images/chart.svg" alt="Trades" />
            <span>{tradeCount24h.toLocaleString()} Trades</span>
          </div>
          <div className="flex flex-1 justify-center items-center space-x-1">
            <img src="/assets/images/droplet.svg" alt="Value" />
            <span>₦{(volume24h / 1000).toFixed(0)}K</span>
          </div>
          <div className="flex flex-1 justify-center items-center space-x-1">
            <img src="/assets/images/clock.svg" alt="Date" />
            <span>{formatClosingDate(event.closingDate)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

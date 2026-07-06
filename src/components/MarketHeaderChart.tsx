'use client';

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { calculateYAxisDomain } from "../lib/market-utils";

interface MarketHeaderChartProps {
  data: Array<{ date: string; value: number }>;
  loading?: boolean;
  error?: string;
}

export default function MarketHeaderChart({ data, loading, error }: MarketHeaderChartProps) {
  // Loading state
  if (loading) {
    return (
      <div className="h-64 mb-6 flex items-center justify-center bg-gray-50 rounded">
        <div className="animate-pulse text-gray-500">Loading chart...</div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="h-64 mb-6 flex items-center justify-center bg-gray-50 rounded">
        <div className="text-red-500 text-sm">Failed to load chart: {error}</div>
      </div>
    );
  }

  // Empty state
  if (!data || data.length === 0) {
    return (
      <div className="h-64 mb-6 flex items-center justify-center bg-gray-50 rounded">
        <div className="text-gray-500 text-sm">No chart data available</div>
      </div>
    );
  }

  // Calculate Y-axis domain based on data
  const [yMin, yMax] = calculateYAxisDomain(data);

  // Generate Y-axis ticks: always show 0, 25, 50, 75, 100
  const allTicks = [0, 0.25, 0.5, 0.75, 1];
  // Filter ticks that are within the domain
  const yAxisTicks = allTicks.filter(tick => tick <= yMax);

  // Data is already subsampled from transformPriceHistory
  const filteredData = data;

  return (
    <div className="h-64 mb-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={filteredData} margin={{ left: 20, right: 0 }}>
          <XAxis
            dataKey="date"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
          />
          <YAxis
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#6b7280' }}
            tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
            domain={[yMin, yMax]}
            ticks={yAxisTicks}
          />
          <Tooltip
            formatter={(value) => [`${(Number(value) * 100).toFixed(1)}%`, 'Price']}
            labelStyle={{ color: '#6b7280' }}
          />
          <Line
            type="linear"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

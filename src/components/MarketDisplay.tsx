'use client';

import { useSelectedEventSlug } from '../lib/event-store';
import MarketHeader from './MarketHeader';

export default function MarketDisplay() {
  const selectedEventSlug = useSelectedEventSlug();

  // No event selected yet - show initial state (only happens on first visit before any selection)
  if (!selectedEventSlug) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
        <p className="text-gray-500">Loading market...</p>
      </div>
    );
  }

  // Render MarketHeader with the selected event slug
  // MarketHeader will handle fetching its own data independently
  return <MarketHeader eventSlug={selectedEventSlug} />;
}

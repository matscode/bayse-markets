'use client';

import { useEffect } from 'react';
import { useEvents } from '../lib/hooks';
import { useEventStore } from '../lib/event-store';
import type { EventSummary } from '../lib/api-types';
import Button from './Button';

export default function EventSelect() {
  // Use individual selectors to ensure proper reactivity
  const events = useEventStore((state) => state.events);
  const selectedEventSlug = useEventStore((state) => state.selectedEvent?.slug ?? null);
  const setEvents = useEventStore((state) => state.setEvents);
  const setLoading = useEventStore((state) => state.setLoading);
  const setError = useEventStore((state) => state.setError);
  const selectEvent = useEventStore((state) => state.selectEvent);

  // Fetch top 10 trending events
  const { data: eventsData, isLoading: fetchLoading, error: fetchError, refetch } = useEvents();

  // Update store when data changes
  useEffect(() => {
    setLoading(fetchLoading);
  }, [fetchLoading, setLoading]);

  useEffect(() => {
    if (fetchError) {
      setError(fetchError.message);
    } else {
      setError(null);
    }
  }, [fetchError, setError]);

  useEffect(() => {
    if (eventsData?.data) {
      setEvents(eventsData.data);
    }
  }, [eventsData, setEvents]);

  const handleSelect = (slug: string) => {
    const event = events.find((ev) => ev.slug === slug);
    if (event) {
      selectEvent(event);
    }
  };

  if (fetchLoading && events.length === 0) {
    return (
      <div className="h-10 w-full bg-gray-100 animate-pulse rounded" />
    );
  }

  if (fetchError) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-red-500 text-sm">Failed to load</span>
        <Button size="sm" onClick={() => refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <select
      value={selectedEventSlug || ''}
      onChange={(e) => handleSelect(e.target.value)}
      className="w-full px-3 py-2 border border-gray-200 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
    >
      {events.map((event) => (
        <option key={event.slug} value={event.slug}>
          {event.title}
        </option>
      ))}
    </select>
  );
}

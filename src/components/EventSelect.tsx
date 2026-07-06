'use client';

import { Suspense, useEffect } from 'react';
import { useEvents } from '../lib/hooks';
import { useEventStore } from '../lib/event-store';
import Button from './Button';
import { useUrlEventSlug } from '../lib/use-url-event-slug';

function EventSelectInner() {
  const events = useEventStore((state) => state.events);
  const selectedEventSlug = useEventStore((state) => state.selectedEvent?.slug ?? null);
  const setEvents = useEventStore((state) => state.setEvents);

  const { data: eventsData, isLoading: fetchLoading, error: fetchError, refetch } = useEvents();
  const { handleSelectEvent } = useUrlEventSlug();

  useEffect(() => {
    if (eventsData?.data) {
      setEvents(eventsData.data);
    }
  }, [eventsData, setEvents]);

  if (fetchLoading && events.length === 0) {
    return (
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-gray-200 animate-pulse rounded"></div>
        <div className="flex-1 h-10 bg-gray-100 animate-pulse rounded border border-gray-200"></div>
      </div>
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
    <div className="flex items-center space-x-2">
      <select
        value={selectedEventSlug || ''}
        onChange={(e) => handleSelectEvent(e.target.value)}
        className="flex-1 px-3 py-2 border border-gray-200 rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      >
        {events.map((event) => (
          <option key={event.slug} value={event.slug}>
            {event.title}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function EventSelect() {
  return (
    <Suspense fallback={
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-gray-200 animate-pulse rounded"></div>
        <div className="flex-1 h-10 bg-gray-100 animate-pulse rounded border border-gray-200"></div>
      </div>
    }>
      <EventSelectInner />
    </Suspense>
  );
}

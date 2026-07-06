// useUrlEventSlug - Hook to manage event slug via URL query param
import { useCallback, useEffect, useRef } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useEventStore } from './event-store';

const EVENT_PARAM = 'event';

export function useUrlEventSlug() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const events = useEventStore((state) => state.events);
  const selectEvent = useEventStore((state) => state.selectEvent);

  const urlSlugChecked = useRef(false);

  // Get slug from URL
  const getUrlSlug = useCallback(() => {
    return searchParams.get(EVENT_PARAM);
  }, [searchParams]);

  // Update URL with event slug (shallow)
  const updateUrlSlug = useCallback((slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(EVENT_PARAM, slug);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [router, pathname, searchParams]);

  // Validate and apply URL slug when events load
  useEffect(() => {
    const slugFromUrl = getUrlSlug();
    if (!slugFromUrl) return;

    // Check if slug exists in events
    const event = events.find((e) => e.slug === slugFromUrl);
    if (event) {
      selectEvent(event);
    }
    // If invalid slug, do nothing - let fallback logic handle it
  }, [events, getUrlSlug, selectEvent]);

  // Handle event selection - update URL
  const handleSelectEvent = useCallback((slug: string) => {
    const event = events.find((e) => e.slug === slug);
    if (event) {
      selectEvent(event);
      updateUrlSlug(slug);
    }
  }, [events, selectEvent, updateUrlSlug]);

  return {
    handleSelectEvent,
    getUrlSlug,
  };
}

// Event Store - Global state management for Bayse events
// Uses Zustand with persist middleware for localStorage persistence
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { EventSummary } from './api-types';

interface EventState {
  // Events list (slimmed - only slug/title/category for dropdown)
  events: EventSummary[];
  isLoading: boolean;
  error: string | null;
  
  // Selected event (persisted as full EventSummary object)
  selectedEvent: EventSummary | null;
  
  // Actions
  setEvents: (events: EventSummary[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  selectEvent: (event: EventSummary) => void;
}

export const useEventStore = create<EventState>()(
  persist(
    (set, get) => ({
      // Initial state
      events: [],
      isLoading: true,
      error: null,
      selectedEvent: null,
      
      // Actions
      setEvents: (events) => {
        const state = get();
        
        // Ensure persisted selected event is in the list (for dropdown consistency)
        let finalEvents = events;
        if (state.selectedEvent && !events.some(e => e.slug === state.selectedEvent!.slug)) {
          finalEvents = [state.selectedEvent, ...events];
        }
        
        // Auto-select first event only on initial load (when no event selected)
        if (!state.selectedEvent && finalEvents.length > 0) {
          set({
            events: finalEvents,
            selectedEvent: finalEvents[0],
          });
        } else {
          set({ events: finalEvents });
        }
      },
      
      setLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error, isLoading: false }),
      
      selectEvent: (event) => set({
        selectedEvent: event,
      }),
    }),
    {
      name: 'bayse-event-storage',
      partialize: (state) => ({
        selectedEvent: state.selectedEvent,
      }),
    }
  )
);

// Selector hooks for optimized re-renders
export const useEvents = () => useEventStore((state) => state.events);
export const useSelectedEvent = () => useEventStore((state) => state.selectedEvent);
export const useSelectedEventSlug = () => useEventStore((state) => state.selectedEvent?.slug ?? null);
export const useIsEventsLoading = () => useEventStore((state) => state.isLoading);
export const useEventsError = () => useEventStore((state) => state.error);
export const useIsInitialized = () => useEventStore((state) => state.selectedEvent !== null);

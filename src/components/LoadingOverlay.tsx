'use client';

import { useSelectedEventSlug, useEventsError } from '../lib/event-store';

export default function LoadingOverlay() {
  const selectedEventSlug = useSelectedEventSlug();
  const error = useEventsError();

  // Don't show if we have a selected event
  if (selectedEventSlug) {
    return null;
  }

  // Show error state
  if (error) {
    return (
      <div className="fixed inset-0 bg-white/90 z-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mb-4">
            <svg
              className="w-16 h-16 mx-auto text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Failed to load market data
          </h3>
          <p className="text-gray-500 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Show loading state
  return (
    <div className="fixed inset-0 bg-white/80 z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Loading market data...
        </h3>
        <p className="text-gray-500 text-sm">
          Fetching events and initializing the market
        </p>
      </div>
    </div>
  );
}

# Bayse Markets - CLOB Market Detail Page

A Next.js + TypeScript application that displays a CLOB (Central Limit Order Book) market detail page with live trading data from the Bayse Markets API.

**Live URL:** https://bayse.matsco.de

## How to Run

```bash
# Install dependencies
npm install

# Set your API key
cp .env.example .env.local
# Edit .env.local and add your NEXT_PUBLIC_BAYSE_PUBLIC_KEY

# Start development server
npm run dev

# Open http://localhost:3000
```

## How to Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Design Decisions

### Architecture
- **Next.js App Router** with TypeScript for type safety across the stack
- **TanStack Query** for data fetching with automatic caching, polling, and error handling
- **Zustand** for global state (selected event) with localStorage persistence
- **Tailwind CSS v4** with CSS variables for theming
- **Recharts** for price history visualization
- **dayjs** for date formatting across timezones

### API Proxy
- Next.js rewrites proxy `/bayse-api/*` to `https://relay.bayse.markets/*` to avoid CORS
- API key sent via `X-Public-Key` header (configured in `.env.local`)
- Timeframe uses `24H` instead of `1D` per API requirements

### State Management
- Events list fetched via TanStack Query, stored in Zustand for dropdown
- Selected event persisted to localStorage to maintain state on reload
- URL query param `?event=` for shareable event selection (shallow routing)
- Per-panel loading/error states - one panel failing doesn't affect others

### Component Structure
- `MarketHeader` - Event info, price, chart, timeframe selector
- `OrderBook` - Bid/ask depth ladder with cumulative bars
- `MarketHeaderChart` - Recharts-based price history visualization
- `EventSelect` - Dropdown with skeleton loader, URL-based selection
- `BuySellPanel` - Order entry UI (presentation only, no write calls)

## Assumptions

- Desktop-first layout (≥1280px) per Figma specification
- Buy/Sell panel is UI-only - no actual order submission
- Polling acceptable for live updates (no WebSocket)
- Events list limited to top 10 trending open events
- Price history uses decimal values (0-1) for Recharts compatibility
- Invalid event slugs in URL gracefully fall back to persisted/first event

## What I'd Improve with More Time

1. **WebSocket integration** - Replace polling with market data WebSocket for real-time updates
2. **Mobile layout** - Responsive design for tablet/mobile views
3. **Order book aggregation** - Configurable depth grouping for levels
4. **Trade tape pagination** - Load more trades on scroll
5. **Market search** - Full search across all events, not just trending
6. **Error boundaries** - Per-panel error boundaries with retry buttons
7. **Unit tests** - More tests for data transformation logic and derived calculations

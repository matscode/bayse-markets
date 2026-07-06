import EventSelect from "../components/EventSelect";
import MarketDisplay from "../components/MarketDisplay";
import OrderBook from "../components/OrderBook";

export default function Home() {
  return (
    <div className="col-span-8 space-y-6">
      <MarketDisplay />
      <OrderBook />
    </div>
  );
}

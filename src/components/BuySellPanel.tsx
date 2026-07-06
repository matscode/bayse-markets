interface BuySellPanelProps {
  marketPrice?: number;
  availableBalance?: number;
  feeRate?: number;
}

export default function BuySellPanel({
  marketPrice = 45000.00,
  availableBalance = 12500.50,
  feeRate = 0.1
}: BuySellPanelProps) {
  return (
    <div className="bg-white rounded-lg p-6">
      {/* Panel Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Trade</h2>
        <p className="text-gray-500 text-sm mt-1">Buy and sell BTC instantly</p>
      </div>

      {/* Order Type Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button className="flex-1 py-2 text-center font-medium border-b-2 border-blue-600 text-blue-600">
          Market
        </button>
        <button className="flex-1 py-2 text-center font-medium text-gray-500 hover:text-gray-700">
          Limit
        </button>
        <button className="flex-1 py-2 text-center font-medium text-gray-500 hover:text-gray-700">
          Stop
        </button>
      </div>

      {/* Buy Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-green-600">Buy BTC</h3>
          <span className="text-sm text-gray-500">Balance: ${availableBalance.toLocaleString()}</span>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (USD)</label>
            <div className="relative">
              <input
                type="text"
                defaultValue="1000"
                className="w-full pl-3 pr-12 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <span className="text-gray-500 text-sm">USD</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (USD)</label>
            <div className="relative">
              <input
                type="text"
                defaultValue={marketPrice.toFixed(2)}
                className="w-full pl-3 pr-12 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <span className="text-gray-500 text-sm">USD</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">You will receive</span>
              <span className="font-medium">0.0222 BTC</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Fee ({feeRate}%)</span>
              <span className="text-gray-600">$1.00</span>
            </div>
          </div>

          <button className="w-full py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700">
            Buy BTC
          </button>
        </div>
      </div>

      {/* Sell Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-red-600">Sell BTC</h3>
          <span className="text-sm text-gray-500">Balance: 0.5 BTC</span>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (BTC)</label>
            <div className="relative">
              <input
                type="text"
                defaultValue="0.1"
                className="w-full pl-3 pr-12 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <span className="text-gray-500 text-sm">BTC</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (USD)</label>
            <div className="relative">
              <input
                type="text"
                defaultValue={marketPrice.toFixed(2)}
                className="w-full pl-3 pr-12 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <span className="text-gray-500 text-sm">USD</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">You will receive</span>
              <span className="font-medium">$4,500.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Fee ({feeRate}%)</span>
              <span className="text-gray-600">$4.50</span>
            </div>
          </div>

          <button className="w-full py-3 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700">
            Sell BTC
          </button>
        </div>
      </div>

      {/* Quick Amount Buttons */}
      <div className="mt-6">
        <p className="text-sm text-gray-600 mb-2">Quick Amount (USD)</p>
        <div className="grid grid-cols-4 gap-2">
          {[100, 500, 1000, 5000].map((amount) => (
            <button
              key={amount}
              className="py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
            >
              ${amount}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

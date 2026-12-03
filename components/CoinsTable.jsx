export default function CoinsTable({ coins = [] }) {
  const topTwentyCoins = coins.slice(0, 20);

  const formatCurrency = (value) => {
    if (typeof value !== "number" || Number.isNaN(value)) return "—";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: value < 1 ? 4 : 2,
      maximumFractionDigits: value < 1 ? 6 : 2,
    }).format(value);
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50 text-gray-700">
            <th className="px-4 py-3 text-left font-semibold">Asset</th>
            <th className="px-4 py-3 text-right font-semibold">Current Price</th>
            <th className="px-4 py-3 text-right font-semibold">24h Change (%)</th>
          </tr>
        </thead>
        <tbody>
          {topTwentyCoins.map((coin) => {
            const change = coin.price_change_percentage_24h;
            const isPositive = typeof change === "number" && change >= 0;
            const changeColor =
              typeof change === "number"
                ? isPositive
                  ? "text-emerald-600"
                  : "text-rose-600"
                : "text-gray-500";

            return (
              <tr
                key={coin.id}
                className="border-b border-gray-100 transition-colors last:border-b-0 odd:bg-white even:bg-gray-50/40 hover:bg-blue-50/50"
              >
                <td className="px-4 py-3 text-left">
                  <div className="flex items-center gap-3">
                    <img
                      src={coin.image}
                      alt={coin.name}
                      className="h-6 w-6 shrink-0 rounded-full object-cover"
                    />
                    <span className="font-medium text-gray-900">{coin.name}</span>
                    <span className="text-xs font-medium uppercase text-gray-400">
                      {coin.symbol}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-medium tabular-nums text-gray-900">
                  {formatCurrency(coin.current_price)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-medium tabular-nums ${changeColor}`}
                >
                  {typeof change === "number"
                    ? `${isPositive ? "+" : ""}${change.toFixed(2)}%`
                    : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
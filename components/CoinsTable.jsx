"use client";

import { useState } from "react";

export default function CoinsTable({ coins = [] }) {
  const [selectedCoinId, setSelectedCoinId] = useState(null);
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
          <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wider text-gray-600">
            <th className="px-4 py-3 text-left font-semibold">#</th>
            <th className="px-4 py-3 text-left font-semibold">Asset</th>
            <th className="px-4 py-3 text-right font-semibold">Current Price</th>
            <th className="px-4 py-3 text-right font-semibold">24h Change (%)</th>
          </tr>
        </thead>
        <tbody>
          {topTwentyCoins.map((coin, index) => {
            const change = coin.price_change_percentage_24h;
            const isPositive = typeof change === "number" && change >= 0;
            const isSelected = selectedCoinId === coin.id;

            const badgeStyle =
              typeof change === "number"
                ? isPositive
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                  : "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20"
                : "bg-gray-100 text-gray-500 ring-1 ring-inset ring-gray-500/20";

            const rowStyle = isSelected
              ? "bg-blue-50/90 ring-1 ring-inset ring-blue-300"
              : "odd:bg-white even:bg-gray-50/40 hover:bg-blue-50/60";

            return (
              <tr
                key={coin.id}
                onClick={() =>
                  setSelectedCoinId((prev) => (prev === coin.id ? null : coin.id))
                }
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedCoinId((prev) =>
                      prev === coin.id ? null : coin.id
                    );
                  }
                }}
                className={`group cursor-pointer border-b border-gray-100 transition-all duration-150 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${rowStyle}`}
              >
                <td className="px-4 py-3 text-left text-xs font-medium tabular-nums text-gray-400">
                  {coin.market_cap_rank ?? index + 1}
                </td>
                <td className="px-4 py-3 text-left">
                  <div className="flex items-center gap-3">
                    <img
                      src={coin.image}
                      alt={coin.name}
                      className="h-6 w-6 shrink-0 rounded-full object-cover transition-transform duration-150 group-hover:scale-105"
                    />
                    <span className="font-medium text-gray-900 transition-colors duration-150 group-hover:text-blue-700">
                      {coin.name}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                      {coin.symbol}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-medium tabular-nums text-gray-900">
                  {formatCurrency(coin.current_price)}
                </td>
                <td className="px-4 py-3 text-right">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums ${badgeStyle}`}
                  >
                    {typeof change === "number"
                      ? `${isPositive ? "+" : ""}${change.toFixed(2)}%`
                      : "—"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
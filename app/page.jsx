import CoinsTable from "../components/CoinsTable";

const COINGECKO_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=gecko_desc&per_page=20&page=1&sparkline=true&price_change_percentage=%2724h%27";

async function getCoins() {
  const response = await fetch(COINGECKO_URL, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch cryptocurrency market data.");
  }

  const data = await response.json();
  return Array.isArray(data) ? data.slice(0, 20) : [];
}

export default async function HomePage() {
  const coins = await getCoins();

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Top 20 Cryptocurrencies
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Live market prices and 24-hour performance in USD.
          </p>
        </div>

        <CoinsTable coins={coins} />
      </div>
    </main>
  );
}
type ForecastEntry = {
  dt: number;
  main: { temp: number };
};

const daysToShow = 5;
const timeZone = "Asia/Jakarta";

const localDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const localHour = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  hour: "2-digit",
  hourCycle: "h23",
});
const displayDate = new Intl.DateTimeFormat("en-GB", {
  timeZone,
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

async function fetchForecast(apiKey: string): Promise<ForecastEntry[]> {
  const url = new URL("https://api.openweathermap.org/data/2.5/forecast");
  url.search = new URLSearchParams({
    lat: "-6.2088",
    lon: "106.8456",
    units: "metric",
    appid: apiKey,
  }).toString();

  let response: Response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  } catch {
    throw new Error("Could not reach OpenWeatherMap. Check your connection and retry.");
  }

  if (response.status === 401) {
    throw new Error("OpenWeatherMap rejected the API key. Check that the key is active.");
  }
  if (!response.ok) {
    throw new Error(`OpenWeatherMap returned HTTP ${response.status}.`);
  }

  const { list } = (await response.json()) as { list?: ForecastEntry[] };
  if (!Array.isArray(list)) {
    throw new Error("OpenWeatherMap returned an unexpected forecast response.");
  }
  return list;
}

function selectDailyForecast(entries: ForecastEntry[]): ForecastEntry[] {
  const byDate = new Map<string, { entry: ForecastEntry; hoursFromNoon: number }>();

  for (const entry of entries.toSorted((first, second) => first.dt - second.dt)) {
    const date = new Date(entry.dt * 1000);
    const dateKey = localDate.format(date);
    const hoursFromNoon = Math.abs(Number(localHour.format(date)) - 12);
    const selected = byDate.get(dateKey);

    if (!selected || hoursFromNoon < selected.hoursFromNoon) {
      byDate.set(dateKey, { entry, hoursFromNoon });
    }
  }

  if (byDate.size < daysToShow) {
    throw new Error(`OpenWeatherMap returned forecasts for only ${byDate.size} Jakarta dates.`);
  }
  return Array.from(byDate.values(), ({ entry }) => entry).slice(0, daysToShow);
}

async function main(): Promise<void> {
  const apiKey = process.env.OPENWEATHER_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Set OPENWEATHER_API_KEY in .env or in the environment.");
  }

  const dailyForecast = selectDailyForecast(await fetchForecast(apiKey));
  console.log("Weather forecast for Jakarta (WIB):");
  for (const { dt, main } of dailyForecast) {
    console.log(`${displayDate.format(dt * 1000)}: ${main.temp.toFixed(2)}°C`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Could not load the forecast.");
  process.exitCode = 1;
});

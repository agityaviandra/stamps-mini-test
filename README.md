# STAMPS Mini Test

Two TypeScript command-line programs. Requires Node.js 24 or newer.

## 1. Number list

```sh
npm run numbers
```

Prints the numbers from 100 to 1 in one comma-separated line, skipping primes and substituting `Foo`, `Bar`, or `FooBar` for the corresponding multiples.

![Number list output](screenshots/numbers.png)

## 2. Jakarta weather forecast

Copy `.env.example` to `.env` and set `OPENWEATHER_API_KEY` to an active key from your [OpenWeather account](https://home.openweathermap.org/api_keys). The `.env` file is excluded from Git.

```sh
cp .env.example .env
# Set OPENWEATHER_API_KEY in .env before running the command.
npm run weather
```

The program uses OpenWeatherMap's free [5 Day / 3 Hour Forecast API](https://openweathermap.org/api/forecast5). It prints the first five available Jakarta calendar dates (WIB), starting today when the forecast includes it. Each date uses the available three-hour forecast closest to local noon, in Celsius.

The screenshot below uses a simulated API response.

![Weather output with a simulated API response](screenshots/weather-fixture.png)

## Type-check

```sh
npm ci
npm run check
```

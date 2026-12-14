// Weather Check - CIT 313 Review assignment
// Web services used (no API key needed):
//   Geocoding: https://geocoding-api.open-meteo.com/v1/search?name=Huntington&count=1
//   Forecast:  https://api.open-meteo.com/v1/forecast?latitude=38.42&longitude=-82.45
//              &current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph

// Weather codes the forecast service returns, translated to words.
const WEATHER_CODES = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Freezing fog",
  51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain",
  66: "Freezing rain", 67: "Heavy freezing rain",
  71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
  80: "Rain showers", 81: "Rain showers", 82: "Violent rain showers",
  85: "Snow showers", 86: "Heavy snow showers",
  95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with hail"
};

// Every successful search is added here, newest first.
const history = [];

// TODO 1: listen for the form's submit event. Call event.preventDefault() so the page does not reload.

// TODO 2: validate the city: trim it; it must be at least 2 characters.
//         If not, show a message in #error (no alert()) and stop.

// TODO 3: write an async function getWeather(city, units) that
//   a) fetches the geocoding URL for the city (use encodeURIComponent) and reads the JSON
//   b) if data.results is missing, shows "No city named ... was found." in #error
//   c) otherwise takes results[0] (name, admin1, country, latitude, longitude)
//      and fetches the forecast URL for that latitude and longitude
//   d) returns or displays: city, state/region, country, temperature with its unit,
//      wind speed, and the conditions text from WEATHER_CODES
//   Wrap it in try/catch and show a friendly message in #error if the network fails.

// TODO 4: show the result in #results, add it to the start of the history array,
//         and rebuild the #history table body from the array.

// TODO 5: clicking a row in the history table searches for that city again.

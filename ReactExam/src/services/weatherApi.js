import { API_ROOT } from '../constants';

const round = (value) => Math.round(value);

export async function fetchWeather(city, apiKey) {
  const query = encodeURIComponent(city.trim());
  const key = apiKey.trim();

  if (!key) {
    throw new Error('Додайте OpenWeather API key, щоб завантажити погоду.');
  }

  const weatherUrl = `${API_ROOT}/data/2.5/weather?q=${query}&appid=${key}&units=metric&lang=uk`;
  const forecastUrl = `${API_ROOT}/data/2.5/forecast?q=${query}&appid=${key}&units=metric&lang=uk`;

  const [weatherResponse, forecastResponse] = await Promise.all([
    fetch(weatherUrl),
    fetch(forecastUrl)
  ]);

  if (!weatherResponse.ok) {
    if (weatherResponse.status === 404) throw new Error('Місто не знайдено. Спробуйте іншу назву.');
    if (weatherResponse.status === 401) throw new Error('OpenWeather не прийняв API key. Перевірте ключ.');
    throw new Error('Не вдалося отримати поточну погоду.');
  }

  if (!forecastResponse.ok) {
    throw new Error('Не вдалося отримати прогноз.');
  }

  const current = await weatherResponse.json();
  const forecast = await forecastResponse.json();
  const dailyForecast = forecast.list
    .filter((item) => item.dt_txt.includes('12:00:00'))
    .slice(0, 5)
    .map((item) => ({
      date: new Date(item.dt * 1000),
      temp: round(item.main.temp),
      min: round(item.main.temp_min),
      max: round(item.main.temp_max),
      main: item.weather?.[0]?.main,
      description: item.weather?.[0]?.description
    }));

  return {
    city: current.name,
    country: current.sys.country,
    updatedAt: new Date(current.dt * 1000),
    temp: round(current.main.temp),
    feelsLike: round(current.main.feels_like),
    humidity: current.main.humidity,
    wind: Math.round(current.wind.speed),
    pressure: current.main.pressure,
    main: current.weather?.[0]?.main,
    description: current.weather?.[0]?.description,
    forecast: dailyForecast
  };
}

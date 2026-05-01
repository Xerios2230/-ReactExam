import { forecastFormatter } from '../utils/formatters';
import { getWeatherLabel, getWeatherMood } from '../utils/weatherUtils';
import WeatherIcon from './WeatherIcon';

function ForecastCard({ day }) {
  return (
    <article className="forecast-card">
      <span className="forecast-date">{forecastFormatter.format(day.date)}</span>
      <WeatherIcon mood={getWeatherMood(day.main)} size="small" />
      <strong>{day.temp}°</strong>
      <span>{day.description || getWeatherLabel(day.main)}</span>
    </article>
  );
}

export default ForecastCard;

import { Droplets, Heart, MapPin, ThermometerSun, Wind } from 'lucide-react';
import { timeFormatter } from '../utils/formatters';
import { getWeatherLabel } from '../utils/weatherUtils';
import Loader from './Loader';
import WeatherIcon from './WeatherIcon';

function CurrentWeather({ error, isFavorite, mood, status, toggleFavorite, weather }) {
  return (
    <article className="current-weather">
      {status === 'loading' && <Loader status={status} />}
      {status === 'error' && <Loader error={error} status={status} />}

      {status === 'ready' && weather && (
        <>
          <div className="current-top">
            <div>
              <div className="location">
                <MapPin size={20} />
                {weather.city}, {weather.country}
              </div>
              <p className="updated">Оновлено о {timeFormatter.format(weather.updatedAt)}</p>
            </div>
            <button
              type="button"
              className={`favorite-toggle ${isFavorite ? 'is-active' : ''}`}
              onClick={toggleFavorite}
              aria-label="Додати або прибрати з улюблених"
            >
              <Heart size={20} fill="currentColor" />
            </button>
          </div>

          <div className="weather-main">
            <WeatherIcon mood={mood} />
            <div>
              <div className="temperature">{weather.temp}°</div>
              <p className="description">{weather.description || getWeatherLabel(weather.main)}</p>
              <p className="feels">Відчувається як {weather.feelsLike}°</p>
            </div>
          </div>

          <div className="metrics">
            <div>
              <ThermometerSun size={19} />
              <span>Тиск</span>
              <strong>{weather.pressure} гПа</strong>
            </div>
            <div>
              <Droplets size={19} />
              <span>Вологість</span>
              <strong>{weather.humidity}%</strong>
            </div>
            <div>
              <Wind size={19} />
              <span>Вітер</span>
              <strong>{weather.wind} м/с</strong>
            </div>
          </div>
        </>
      )}
    </article>
  );
}

export default CurrentWeather;

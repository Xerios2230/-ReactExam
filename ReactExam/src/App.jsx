import { ThermometerSun } from 'lucide-react';
import ApiKeyPanel from './components/ApiKeyPanel';
import CurrentWeather from './components/CurrentWeather';
import Favorites from './components/Favorites';
import Forecast from './components/Forecast';
import SearchForm from './components/SearchForm';
import { useWeather } from './hooks/useWeather';
import './styles/animations.css';

function App() {
  const {
    activeCity,
    apiKey,
    error,
    favorites,
    isFavorite,
    mood,
    query,
    setActiveCity,
    setApiKey,
    setQuery,
    status,
    submitSearch,
    toggleFavorite,
    removeFavorite,
    weather
  } = useWeather();

  return (
    <main className={`app app--${mood}`}>
      <div className="app-shell">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">React Weather</p>
            <h1>Погода для будь-якого міста</h1>
            <p className="hero-subtitle">Поточна температура, прогноз на 5 днів, атмосферні показники та список улюблених міст.</p>
          </div>

          <SearchForm query={query} setQuery={setQuery} onSubmit={submitSearch} />
        </section>

        <ApiKeyPanel apiKey={apiKey} setApiKey={setApiKey} />

        <section className="dashboard">
          <CurrentWeather
            error={error}
            isFavorite={isFavorite}
            mood={mood}
            status={status}
            toggleFavorite={toggleFavorite}
            weather={weather}
          />

          <Favorites
            activeCity={activeCity}
            favorites={favorites}
            removeFavorite={removeFavorite}
            setActiveCity={setActiveCity}
          />
        </section>

        <section className="forecast-section">
          <div className="section-heading">
            <ThermometerSun size={20} />
            <h2>Прогноз на 5 днів</h2>
          </div>

          <Forecast forecast={weather?.forecast} status={status} />
        </section>
      </div>
    </main>
  );
}

export default App;

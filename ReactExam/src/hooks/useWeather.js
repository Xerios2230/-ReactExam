import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_CITY } from '../constants';
import { fetchWeather } from '../services/weatherApi';
import { getStoredApiKey, getStoredFavorites, saveFavorites } from '../utils/storage';
import { getWeatherMood } from '../utils/weatherUtils';

export function useWeather() {
  const [apiKey, setApiKey] = useState(getStoredApiKey);
  const [query, setQuery] = useState(DEFAULT_CITY);
  const [activeCity, setActiveCity] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState(null);
  const [favorites, setFavorites] = useState(getStoredFavorites);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const mood = useMemo(() => getWeatherMood(weather?.main), [weather]);
  const isFavorite = weather && favorites.some((city) => city.toLowerCase() === weather.city.toLowerCase());

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    let isCurrent = true;

    async function load() {
      setStatus('loading');
      setError('');

      try {
        const result = await fetchWeather(activeCity, apiKey);
        if (!isCurrent) return;
        setWeather(result);
        setQuery(result.city);
        setStatus('ready');
      } catch (fetchError) {
        if (!isCurrent) return;
        setError(fetchError.message);
        setStatus('error');
      }
    }

    load();

    return () => {
      isCurrent = false;
    };
  }, [activeCity, apiKey]);

  const submitSearch = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    setActiveCity(query.trim());
  };

  const toggleFavorite = () => {
    if (!weather) return;

    setFavorites((current) => {
      if (current.some((city) => city.toLowerCase() === weather.city.toLowerCase())) {
        return current.filter((city) => city.toLowerCase() !== weather.city.toLowerCase());
      }

      return [weather.city, ...current].slice(0, 8);
    });
  };

  const removeFavorite = (cityToRemove) => {
    setFavorites((current) => current.filter((city) => city !== cityToRemove));
  };

  return {
    activeCity,
    apiKey,
    error,
    favorites,
    isFavorite,
    mood,
    query,
    removeFavorite,
    setActiveCity,
    setApiKey,
    setQuery,
    status,
    submitSearch,
    toggleFavorite,
    weather
  };
}

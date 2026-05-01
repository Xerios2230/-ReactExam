import { API_KEY_STORAGE, DEFAULT_FAVORITES, STORAGE_KEY } from '../constants';

export const getStoredFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_FAVORITES;
  } catch {
    return DEFAULT_FAVORITES;
  }
};

export const saveFavorites = (favorites) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
};

export const getStoredApiKey = () => {
  return import.meta.env.VITE_OPENWEATHER_API_KEY || localStorage.getItem(API_KEY_STORAGE) || '';
};

export const saveApiKey = (apiKey) => {
  localStorage.setItem(API_KEY_STORAGE, apiKey);
};

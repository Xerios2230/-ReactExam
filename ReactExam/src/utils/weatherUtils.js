export const getWeatherMood = (main = '') => {
  const value = main.toLowerCase();

  if (value.includes('clear')) return 'clear';
  if (value.includes('cloud')) return 'clouds';
  if (value.includes('rain') || value.includes('drizzle')) return 'rain';
  if (value.includes('snow')) return 'snow';
  if (value.includes('thunder')) return 'storm';
  if (value.includes('mist') || value.includes('fog') || value.includes('haze')) return 'mist';

  return 'clear';
};

export const getWeatherLabel = (main = '') => {
  const value = main.toLowerCase();

  if (value.includes('clear')) return 'Ясно';
  if (value.includes('cloud')) return 'Хмарно';
  if (value.includes('rain') || value.includes('drizzle')) return 'Дощ';
  if (value.includes('snow')) return 'Сніг';
  if (value.includes('thunder')) return 'Гроза';
  if (value.includes('mist') || value.includes('fog') || value.includes('haze')) return 'Туман';

  return main || 'Погода';
};

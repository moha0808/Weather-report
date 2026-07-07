import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
  getWeatherData, 
  getForecastData, 
  getWeatherByCoords, 
  getForecastByCoords,
  getAirPollutionData
} from '../services/weatherApi';

const WeatherContext = createContext();

export const useWeather = () => useContext(WeatherContext);

export const WeatherProvider = ({ children }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airPollution, setAirPollution] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Settings
  const [units, setUnits] = useState(() => localStorage.getItem('units') || 'metric');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  
  // Data
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites')) || []);
  const [searchHistory, setSearchHistory] = useState(() => JSON.parse(localStorage.getItem('searchHistory')) || []);
  
  const [lastQuery, setLastQuery] = useState(null);
  const [lastCoords, setLastCoords] = useState(null);

  // Apply Theme
  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Apply Units changes
  useEffect(() => {
    localStorage.setItem('units', units);
    // Refetch data when units change
    if (lastCoords) {
      fetchWeatherByCoords(lastCoords.lat, lastCoords.lon);
    } else if (lastQuery) {
      fetchWeather(lastQuery);
    }
  }, [units]);

  // Save favorites & history
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const toggleUnit = () => setUnits((prev) => (prev === 'metric' ? 'imperial' : 'metric'));

  const addToHistory = (query) => {
    setSearchHistory((prev) => {
      const newHistory = [query, ...prev.filter((q) => q.toLowerCase() !== query.toLowerCase())].slice(0, 5);
      return newHistory;
    });
  };

  const toggleFavorite = (cityInfo) => {
    setFavorites((prev) => {
      const isFavorite = prev.find((f) => f.name === cityInfo.name);
      if (isFavorite) {
        return prev.filter((f) => f.name !== cityInfo.name);
      }
      return [...prev, cityInfo];
    });
  };

  const fetchWeather = async (query) => {
    try {
      setLoading(true);
      setError(null);
      
      const currentData = await getWeatherData(query, units);
      setWeather(currentData);
      
      const forecastData = await getForecastData(query, units);
      setForecast(forecastData);
      
      if (currentData.coord) {
        const aqData = await getAirPollutionData(currentData.coord.lat, currentData.coord.lon);
        setAirPollution(aqData);
      }

      setLastQuery(query);
      setLastCoords(null);
      addToHistory(currentData.name);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError(null);
      
      const currentData = await getWeatherByCoords(lat, lon, units);
      setWeather(currentData);
      
      const forecastData = await getForecastByCoords(lat, lon, units);
      setForecast(forecastData);

      const aqData = await getAirPollutionData(lat, lon);
      setAirPollution(aqData);

      setLastCoords({ lat, lon });
      setLastQuery(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          setError('Geolocation not supported or permission denied.');
          setLoading(false);
          // Fallback to default city if location fails and we have no data
          if (!weather) {
             fetchWeather('London');
          }
        }
      );
    } else {
      setError('Geolocation not supported by this browser.');
      if (!weather) {
        fetchWeather('London');
      }
    }
  };

  // Initial load
  useEffect(() => {
    getCurrentLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = {
    weather,
    forecast,
    airPollution,
    loading,
    error,
    units,
    theme,
    favorites,
    searchHistory,
    toggleTheme,
    toggleUnit,
    toggleFavorite,
    fetchWeather,
    fetchWeatherByCoords,
    getCurrentLocation,
    clearHistory: () => setSearchHistory([])
  };

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
};

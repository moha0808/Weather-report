import axios from 'axios';

const API_KEY = 'bdd03ba3a8450f43f0faa54112df4ef7';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherApi = axios.create({
  baseURL: BASE_URL,
});

export const getWeatherData = async (query, units = 'metric') => {
  try {
    const { data } = await weatherApi.get('/weather', {
      params: {
        q: query,
        appid: API_KEY,
        units,
      },
    });
    return data;
  } catch (error) {
    throw error;
  }
};

export const getWeatherByCoords = async (lat, lon, units = 'metric') => {
  try {
    const { data } = await weatherApi.get('/weather', {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units,
      },
    });
    return data;
  } catch (error) {
    throw error;
  }
};

export const getForecastData = async (query, units = 'metric') => {
  try {
    const { data } = await weatherApi.get('/forecast', {
      params: {
        q: query,
        appid: API_KEY,
        units,
      },
    });
    return data;
  } catch (error) {
    throw error;
  }
};

export const getForecastByCoords = async (lat, lon, units = 'metric') => {
  try {
    const { data } = await weatherApi.get('/forecast', {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units,
      },
    });
    return data;
  } catch (error) {
    throw error;
  }
};

export const getAirPollutionData = async (lat, lon) => {
  try {
    const { data } = await weatherApi.get('/air_pollution', {
      params: {
        lat,
        lon,
        appid: API_KEY,
      },
    });
    return data;
  } catch (error) {
    console.error('Error fetching air pollution data:', error);
    return null;
  }
};

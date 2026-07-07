import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatTime, formatDate, formatWindSpeed, formatPressure, getWindDirection } from '../utils/helpers';
import { motion } from 'framer-motion';
import { 
  Droplets, Wind, Sun, Sunrise, Sunset, 
  Eye, Compass, Thermometer, CloudRain, Activity
} from 'lucide-react';

const CurrentWeatherCard = () => {
  const { weather, units, loading } = useWeather();

  if (loading || !weather) return null;

  const tempUnit = units === 'metric' ? '°C' : '°F';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 md:p-8 w-full text-center md:text-left"
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-2">
            {weather.name}, <span className="text-gray-500 dark:text-gray-400 text-2xl">{weather.sys.country}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            {formatDate(weather.dt, weather.timezone)} • {formatTime(weather.dt, weather.timezone)}
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex flex-col items-center md:items-end">
          <img 
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`} 
            alt={weather.weather[0].description}
            className="w-32 h-32 drop-shadow-lg filter -mt-6 -mb-6"
          />
          <p className="text-xl capitalize font-medium">{weather.weather[0].description}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-center md:items-stretch mb-8">
        <div className="text-7xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-blue-600 to-cyan-300 dark:from-blue-400 dark:to-cyan-200">
          {Math.round(weather.main.temp)}{tempUnit}
        </div>
        <div className="flex flex-col justify-center gap-2 text-lg">
          <div className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-red-500" />
            <span>Feels like: <strong>{Math.round(weather.main.feels_like)}{tempUnit}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-blue-500" />
            <span>Min: <strong>{Math.round(weather.main.temp_min)}{tempUnit}</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-orange-500" />
            <span>Max: <strong>{Math.round(weather.main.temp_max)}{tempUnit}</strong></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <WeatherDetailItem icon={<Droplets className="text-blue-400" />} label="Humidity" value={`${weather.main.humidity}%`} />
        <WeatherDetailItem icon={<Wind className="text-gray-400" />} label="Wind Speed" value={formatWindSpeed(weather.wind.speed, units)} />
        <WeatherDetailItem icon={<Compass className="text-indigo-400" />} label="Direction" value={getWindDirection(weather.wind.deg)} />
        <WeatherDetailItem icon={<Activity className="text-green-400" />} label="Pressure" value={formatPressure(weather.main.pressure, units)} />
        <WeatherDetailItem icon={<Eye className="text-purple-400" />} label="Visibility" value={`${(weather.visibility / 1000).toFixed(1)} km`} />
        <WeatherDetailItem icon={<CloudRain className="text-gray-500" />} label="Cloudiness" value={`${weather.clouds.all}%`} />
        <WeatherDetailItem icon={<Sunrise className="text-orange-400" />} label="Sunrise" value={formatTime(weather.sys.sunrise, weather.timezone)} />
        <WeatherDetailItem icon={<Sunset className="text-red-400" />} label="Sunset" value={formatTime(weather.sys.sunset, weather.timezone)} />
      </div>
    </motion.div>
  );
};

const WeatherDetailItem = ({ icon, label, value }) => (
  <div className="glass rounded-2xl p-4 flex items-center gap-4 hover:scale-105 transition-transform cursor-default">
    <div className="p-3 bg-white/50 dark:bg-black/20 rounded-full">
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  </div>
);

export default CurrentWeatherCard;

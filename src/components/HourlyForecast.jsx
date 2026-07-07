import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatTime } from '../utils/helpers';
import { motion } from 'framer-motion';

const HourlyForecast = () => {
  const { forecast, units, loading, weather } = useWeather();

  if (loading || !forecast || !weather) return null;

  const tempUnit = units === 'metric' ? '°C' : '°F';
  
  // Get next 24 hours (8 periods of 3 hours)
  const hourlyData = forecast.list.slice(0, 8);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 mt-6"
    >
      <h3 className="text-xl font-bold mb-4">Hourly Forecast</h3>
      <div className="flex overflow-x-auto gap-4 pb-4 hide-scrollbar cursor-grab">
        {hourlyData.map((item, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center justify-center min-w-[100px] p-4 glass rounded-2xl bg-white/5 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
          >
            <span className="text-sm text-gray-600 dark:text-gray-300 mb-2">
              {formatTime(item.dt, weather.timezone)}
            </span>
            <img 
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} 
              alt={item.weather[0].description}
              className="w-12 h-12 my-2 drop-shadow-md"
            />
            <span className="text-lg font-bold">
              {Math.round(item.main.temp)}{tempUnit}
            </span>
            <span className="text-xs text-blue-500 font-medium mt-1">
              {Math.round(item.pop * 100)}% rain
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default HourlyForecast;

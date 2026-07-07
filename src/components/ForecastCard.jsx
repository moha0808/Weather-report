import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatDay } from '../utils/helpers';
import { motion } from 'framer-motion';

const ForecastCard = () => {
  const { forecast, units, loading } = useWeather();

  if (loading || !forecast) return null;

  const tempUnit = units === 'metric' ? '°C' : '°F';

  // Filter forecast to get one reading per day (e.g., around 12:00 PM or the first reading of the day)
  const dailyForecasts = forecast.list.filter(item => item.dt_txt.includes('12:00:00') || item.dt_txt.includes('15:00:00'));
  
  // Sometimes depending on the time of request, we might not get exactly 5 days with 12:00:00. 
  // Let's create a map to ensure we get one per day.
  const uniqueDays = {};
  forecast.list.forEach(item => {
    const date = item.dt_txt.split(' ')[0];
    if (!uniqueDays[date]) {
      // Prefer mid-day readings if possible
      if (item.dt_txt.includes('12:00:00')) {
        uniqueDays[date] = item;
      } else {
         // Keep updating until we hit 12:00:00 or just keep the first one
         if (!uniqueDays[date]) uniqueDays[date] = item;
      }
    } else {
      if (item.dt_txt.includes('12:00:00')) {
        uniqueDays[date] = item;
      }
    }
  });

  const next5Days = Object.values(uniqueDays).slice(1, 6); // Skip today if it's the first element, usually we want next 5 days. 
  // Actually, let's just slice first 5.
  const finalForecast = Object.values(uniqueDays).slice(0, 5);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass rounded-3xl p-6 h-full"
    >
      <h3 className="text-xl font-bold mb-6">5-Day Forecast</h3>
      <div className="flex flex-col gap-4">
        {finalForecast.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/10 dark:hover:bg-black/10 transition-colors">
            <span className="w-12 font-medium">{index === 0 ? 'Today' : formatDay(item.dt)}</span>
            <div className="flex items-center w-1/3">
              <img 
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} 
                alt={item.weather[0].description}
                className="w-10 h-10"
              />
              <span className="text-sm capitalize hidden sm:inline-block ml-2 text-gray-500 dark:text-gray-400">
                {item.weather[0].main}
              </span>
            </div>
            <div className="flex justify-end w-1/4 font-semibold">
              {Math.round(item.main.temp_max)}° <span className="text-gray-400 ml-2">{Math.round(item.main.temp_min)}°</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ForecastCard;

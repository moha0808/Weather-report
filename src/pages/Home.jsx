import React from 'react';
import Header from '../components/Header';
import CurrentWeatherCard from '../components/CurrentWeatherCard';
import HourlyForecast from '../components/HourlyForecast';
import ForecastCard from '../components/ForecastCard';
import WeatherChart from '../components/WeatherChart';
import WeatherMap from '../components/WeatherMap';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { useWeather } from '../context/WeatherContext';
import { getBackgroundClass } from '../utils/helpers';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const { weather, loading, error, theme } = useWeather();

  const bgClass = weather && !loading ? getBackgroundClass(weather.weather[0].main) : 'bg-gradient-cloudy';

  return (
    <div className={`min-h-screen w-full transition-colors duration-1000 ${bgClass} bg-animated`}>
      <div className="container mx-auto px-4 pb-12">
        <Header />
        
        <AnimatePresence mode="wait">
          {error && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Error message={error} />
            </motion.div>
          )}

          {loading && !error && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Loading />
            </motion.div>
          )}

          {!loading && !error && weather && (
            <motion.div 
              key="content"
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col gap-6"
            >
              <CurrentWeatherCard />
              
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="w-full lg:w-2/3 flex flex-col gap-6">
                  <HourlyForecast />
                  <WeatherChart />
                </div>
                
                <div className="w-full lg:w-1/3 flex flex-col gap-6">
                  <ForecastCard />
                  <WeatherMap />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Home;

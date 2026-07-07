import React, { useState, useEffect } from 'react';
import { useWeather } from '../context/WeatherContext';
import { Search, MapPin, RefreshCw, Sun, Moon, CloudSun } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const { 
    theme, 
    toggleTheme, 
    getCurrentLocation, 
    fetchWeather, 
    loading, 
    searchHistory 
  } = useWeather();
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeather(query);
      setQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (historyItem) => {
    setQuery(historyItem);
    fetchWeather(historyItem);
    setShowSuggestions(false);
  };

  return (
    <header className="glass sticky top-0 z-50 p-4 mb-6 rounded-b-3xl">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400">
          <CloudSun className="text-blue-500 w-8 h-8" />
          <span>SkyCast</span>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search city..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              className="w-full pl-10 pr-4 py-2 rounded-full glass focus:outline-none focus:ring-2 focus:ring-blue-400 dark:text-white"
            />
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-500 dark:text-gray-300" />
            <button type="submit" className="hidden">Search</button>
          </form>

          {/* Suggestions Dropdown */}
          {showSuggestions && searchHistory.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute w-full mt-2 glass rounded-xl overflow-hidden z-50 border border-gray-200 dark:border-gray-700"
            >
              <ul>
                {searchHistory.filter(h => h.toLowerCase().includes(query.toLowerCase())).map((item, idx) => (
                  <li 
                    key={idx}
                    onClick={() => handleSuggestionClick(item)}
                    className="px-4 py-2 hover:bg-blue-500/10 cursor-pointer text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button 
            onClick={getCurrentLocation}
            className="p-2 rounded-full glass hover:bg-blue-500/20 transition-colors"
            title="Current Location"
          >
            <MapPin className="w-5 h-5 text-blue-500" />
          </button>
          
          <button 
            onClick={() => window.location.reload()}
            className={`p-2 rounded-full glass hover:bg-blue-500/20 transition-colors ${loading ? 'animate-spin' : ''}`}
            title="Refresh"
          >
            <RefreshCw className="w-5 h-5 text-green-500" />
          </button>

          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full glass hover:bg-blue-500/20 transition-colors"
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;

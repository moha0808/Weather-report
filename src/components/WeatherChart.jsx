import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { useWeather } from '../context/WeatherContext';
import { formatTime } from '../utils/helpers';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const WeatherChart = () => {
  const { forecast, theme, weather, loading } = useWeather();

  if (loading || !forecast || !weather) return null;

  const hourlyData = forecast.list.slice(0, 8);
  const labels = hourlyData.map(item => formatTime(item.dt, weather.timezone));
  const temps = hourlyData.map(item => Math.round(item.main.temp));
  const humidity = hourlyData.map(item => item.main.humidity);

  const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
  const textColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.7)';

  const data = {
    labels,
    datasets: [
      {
        label: 'Temperature',
        data: temps,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        fill: true,
        tension: 0.4,
        yAxisID: 'y',
      },
      {
        label: 'Humidity (%)',
        data: humidity,
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        fill: true,
        tension: 0.4,
        yAxisID: 'y1',
      }
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        labels: {
          color: textColor,
          font: { family: 'system-ui', size: 14 }
        }
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        titleColor: theme === 'dark' ? '#fff' : '#000',
        bodyColor: theme === 'dark' ? '#cbd5e1' : '#334155',
        borderColor: theme === 'dark' ? '#334155' : '#e2e8f0',
        borderWidth: 1,
        padding: 10,
        boxPadding: 4
      }
    },
    scales: {
      x: {
        grid: { color: gridColor, drawBorder: false },
        ticks: { color: textColor }
      },
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        grid: { color: gridColor, drawBorder: false },
        ticks: { color: textColor, callback: (value) => `${value}°` }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: textColor, callback: (value) => `${value}%` }
      },
    },
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 mt-6 h-[400px]"
    >
      <h3 className="text-xl font-bold mb-4">Temperature & Humidity</h3>
      <div className="h-[300px] w-full">
        <Line data={data} options={options} />
      </div>
    </motion.div>
  );
};

export default WeatherChart;

import { format, fromUnixTime } from 'date-fns';

export const getBackgroundClass = (weatherCondition) => {
  if (!weatherCondition) return 'bg-gradient-cloudy';

  const condition = weatherCondition.toLowerCase();
  
  if (condition.includes('clear') || condition.includes('sun')) {
    return 'bg-gradient-sunny';
  }
  if (condition.includes('cloud')) {
    return 'bg-gradient-cloudy';
  }
  if (condition.includes('rain') || condition.includes('drizzle')) {
    return 'bg-gradient-rain';
  }
  if (condition.includes('snow')) {
    return 'bg-gradient-snow';
  }
  if (condition.includes('thunderstorm')) {
    return 'bg-gradient-night'; // Thunderstorm
  }
  return 'bg-gradient-cloudy';
};

export const formatTime = (unixTimestamp, timezoneOffset = 0) => {
  // OpenWeatherMap provides timezone offset in seconds
  // Adjust the timestamp by adding the timezone offset and subtracting the local offset
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);
  const localOffset = new Date().getTimezoneOffset() * 60000;
  const localDate = new Date(date.getTime() + localOffset);
  
  return format(localDate, 'h:mm a');
};

export const formatDate = (unixTimestamp, timezoneOffset = 0) => {
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);
  const localOffset = new Date().getTimezoneOffset() * 60000;
  const localDate = new Date(date.getTime() + localOffset);
  
  return format(localDate, 'EEEE, d MMM yyyy');
};

export const formatDay = (unixTimestamp) => {
  return format(fromUnixTime(unixTimestamp), 'EEE');
};

// Convert speed depending on units setting (metric = m/s -> km/h, imperial = mph)
export const formatWindSpeed = (speed, units) => {
  if (units === 'metric') {
    // OpenWeather API returns m/s for metric, we want km/h
    return `${(speed * 3.6).toFixed(1)} km/h`;
  }
  return `${speed.toFixed(1)} mph`;
};

// Wind direction compass
export const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round((degrees % 360) / 22.5);
  return directions[index % 16];
};

// Convert hPa to mmHg if needed, or keep hPa
export const formatPressure = (pressure, units) => {
  // standard is hPa. user requested settings for hPa or mmHg.
  // 1 hPa = 0.750062 mmHg
  if (units === 'imperial') {
    return `${(pressure * 0.750062).toFixed(0)} mmHg`;
  }
  return `${pressure} hPa`;
};

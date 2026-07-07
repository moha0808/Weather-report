import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useWeather } from '../context/WeatherContext';
import L from 'leaflet';
import { motion } from 'framer-motion';

// Fix for default marker icon in react-leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Component to dynamically change map view when coordinates change
const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};

const WeatherMap = () => {
  const { weather, loading } = useWeather();

  if (loading || !weather) return null;

  const position = [weather.coord.lat, weather.coord.lon];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 mt-6 overflow-hidden relative z-0"
    >
      <h3 className="text-xl font-bold mb-4">Interactive Map</h3>
      <div className="h-[300px] w-full rounded-2xl overflow-hidden relative z-0">
        <MapContainer center={position} zoom={10} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              {weather.name}, {weather.sys.country} <br />
              {weather.weather[0].description}
            </Popup>
          </Marker>
          <MapUpdater center={position} />
        </MapContainer>
      </div>
    </motion.div>
  );
};

export default WeatherMap;

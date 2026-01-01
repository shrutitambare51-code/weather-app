
import React from "react";
import "./weather.css";

const WeatherCard = ({ tempInfo }) => {
  const { temp, humidity, pressure, weathermood, description, name, speed, country, sunset } =
    tempInfo;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getWeatherIcon = (mood) => {
    const moodLower = mood.toLowerCase();
    if (moodLower.includes("clear")) return "☀️";
    if (moodLower.includes("rain")) return "🌧️";
    if (moodLower.includes("drizzle")) return "🌦️";
    if (moodLower.includes("snow")) return "❄️";
    if (moodLower.includes("thunder")) return "⛈️";
    if (moodLower.includes("cloud")) return "☁️";
    return "🌤️";
  };

  return (
    <div className="weather-card">
      <div className="weather-main">
        <div className="location">
          <span className="location-icon">📍</span>
          {name}, {country}
        </div>
        
        <div className="weather-icon-main">
          {getWeatherIcon(weathermood)}
        </div>
        
        <div className="temperature">
          {Math.round(temp)}°C
        </div>
        
        <div className="weather-description">
          {description}
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-card">
          <div className="detail-icon">💧</div>
          <div className="detail-label">Humidity</div>
          <div className="detail-value">{humidity}%</div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">🌬️</div>
          <div className="detail-label">Wind Speed</div>
          <div className="detail-value">{speed} m/s</div>
        </div>

        <div className="detail-card">
          <div className="detail-icon">⚡</div>
          <div className="detail-label">Pressure</div>
          <div className="detail-value">{pressure} hPa</div>
        </div>

        <div className="detail-card sunset-card">
          <div className="detail-icon">🌇</div>
          <div className="detail-label">Sunset</div>
          <div className="detail-value">{formatTime(sunset)}</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
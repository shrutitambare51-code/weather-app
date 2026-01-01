
import React, { useState } from "react";
import "./weather.css";
import WeatherCard from "./weatherCard";

const Weather = () => {
  const [searchValue, setSearchValue] = useState("");
  const [tempInfo, setTempInfo] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherTheme, setWeatherTheme] = useState("default");

  const getWeatherTheme = (mood) => {
    const moodLower = mood.toLowerCase();
    if (moodLower.includes("clear")) return "clear";
    if (moodLower.includes("cloud")) return "cloudy";
    if (moodLower.includes("rain")) return "rainy";
    if (moodLower.includes("drizzle")) return "rainy";
    if (moodLower.includes("snow")) return "snowy";
    if (moodLower.includes("thunder")) return "stormy";
    if (moodLower.includes("mist") || moodLower.includes("fog")) return "misty";
    return "default";
  };

  const getWeatherInfo = async () => {
    if (!searchValue.trim()) {
      setError("Please enter a city name!");
      return;
    }

    setError("");
    setLoading(true);
    setTempInfo(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchValue}&units=metric&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod !== 200) {
        setError("City not found! Please try again.");
        setTempInfo(null);
        setLoading(false);
        return;
      }

      const { temp, humidity, pressure } = data.main;
      const { main: weathermood, description } = data.weather[0];
      const { name } = data;
      const { speed } = data.wind;
      const { country, sunset } = data.sys;

      const myNewWeatherInfo = {
        temp,
        humidity,
        pressure,
        weathermood,
        description,
        name,
        speed,
        country,
        sunset,
      };

      setTempInfo(myNewWeatherInfo);
      setWeatherTheme(getWeatherTheme(weathermood));
      setLoading(false);
      setSearchValue("");

      // ❌ REMOVED AUTO HIDE CODE

    } catch (error) {
      console.log(error);
      setError("Something went wrong. Try again later!");
      setLoading(false);
    }
  };

  return (
    <div className={`weather-app-container theme-${weatherTheme}`}>
      <div className="weather-container">
        <div className="app-header">
          <h1 className="app-title">🌤️ Weather Forecast</h1>
          <p className="app-subtitle">Get real-time weather updates</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            className="search-input"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !loading && getWeatherInfo()}
          />

          <button
            className="search-btn"
            onClick={getWeatherInfo}
            disabled={loading}
          >
            <span className="search-icon">🔍</span>
            {loading ? "..." : "Search"}
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}

        {loading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p className="loading-text">Fetching weather data...</p>
          </div>
        )}

        {tempInfo && !loading && <WeatherCard tempInfo={tempInfo} />}
      </div>
    </div>
  );
};

export default Weather;

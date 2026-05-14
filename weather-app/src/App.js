import { useState } from "react";
import "./App.css";

// My OpenWeatherMap API Key
const API_KEY = "8481b233bf6ea11753556b5318fdb106";

function App() {
  // These are the variables that store our data
  const [cityInput, setCityInput] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // This function fetches weather from the API
  async function fetchWeather() {
    // Don't do anything if the input is empty
    if (cityInput.trim() === "") return;

    setIsLoading(true);
    setErrorMsg("");
    setWeatherData(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=${API_KEY}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        setErrorMsg("City not found. Please try again.");
      } else {
        setWeatherData(data);
      }
    } catch (err) {
      setErrorMsg("Something went wrong. Check your internet.");
    }

    setIsLoading(false);
  }

  // Allow pressing Enter to search
  function handleEnter(e) {
    if (e.key === "Enter") fetchWeather();
  }

  // Pick a background color based on the weather
  function getBgClass(condition) {
    if (!condition) return "bg-default";
    const c = condition.toLowerCase();
    if (c.includes("rain") || c.includes("drizzle")) return "bg-rain";
    if (c.includes("cloud")) return "bg-cloud";
    if (c.includes("clear")) return "bg-clear";
    if (c.includes("snow")) return "bg-snow";
    if (c.includes("thunder")) return "bg-thunder";
    return "bg-default";
  }

  // Pick a weather icon (emoji)
  function getIcon(condition) {
    if (!condition) return "🌤️";
    const c = condition.toLowerCase();
    if (c.includes("thunder")) return "⛈️";
    if (c.includes("rain") || c.includes("drizzle")) return "🌧️";
    if (c.includes("snow")) return "🌨️";
    if (c.includes("mist") || c.includes("fog") || c.includes("haze")) return "🌫️";
    if (c.includes("cloud")) return "☁️";
    if (c.includes("clear")) return "☀️";
    return "🌤️";
  }

  const condition = weatherData?.weather[0]?.description || "";
  const bgClass = getBgClass(condition);

  return (
    <div className={`page ${bgClass}`}>

      {/* ---------- TOP SECTION ---------- */}
      <div className="top-section">
        <h1 className="app-title">🌍 Weather App</h1>
        <p className="app-desc">Type a city name to see the weather</p>

        {/* Search bar */}
        <div className="search-area">
          <input
            type="text"
            placeholder="e.g. Manila, Tokyo, Paris..."
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            onKeyDown={handleEnter}
            className="search-input"
          />
          <button onClick={fetchWeather} className="search-btn">
            Search
          </button>
        </div>
      </div>

      {/* ---------- LOADING ---------- */}
      {isLoading && (
        <div className="status-box">
          <p>⏳ Looking up weather...</p>
        </div>
      )}

      {/* ---------- ERROR ---------- */}
      {errorMsg && (
        <div className="status-box error-box">
          <p>❌ {errorMsg}</p>
        </div>
      )}

      {/* ---------- WEATHER RESULT ---------- */}
      {weatherData && (
        <div className="weather-card">

          {/* City name and country */}
          <h2 className="city-label">
            {weatherData.name}, {weatherData.sys.country}
          </h2>

          {/* Big weather icon */}
          <div className="weather-icon">
            {getIcon(condition)}
          </div>

          {/* Temperature */}
          <p className="temperature">
            {Math.round(weatherData.main.temp)}°C
          </p>

          {/* Description */}
          <p className="description">{condition}</p>

          {/* Extra details */}
          <div className="detail-row">
            <div className="detail-item">
              <span>🌡️</span>
              <span>Feels like</span>
              <strong>{Math.round(weatherData.main.feels_like)}°C</strong>
            </div>
            <div className="detail-item">
              <span>💧</span>
              <span>Humidity</span>
              <strong>{weatherData.main.humidity}%</strong>
            </div>
            <div className="detail-item">
              <span>💨</span>
              <span>Wind</span>
              <strong>{weatherData.wind.speed} m/s</strong>
            </div>
          </div>

        </div>
      )}

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <p>Data from OpenWeatherMap API</p>
        <p>Made by Gabriel Clinton Diaz</p>
      </footer>

    </div>
  );
}

export default App;

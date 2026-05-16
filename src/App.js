import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "9ca73b39c6ceeed60d89ce816086614c";

  const getWeather = async () => {
    if (city === "") return;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (data.cod === "404") {
      setError("City not found");
      setWeather(null);
    } else {
      setWeather(data);
      setError("");
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      getWeather();
    }
  };

  return (
    <div className="App">
      <div className="weather-container">
        <h1>Weather Application</h1>

        <input
          type="text"
          placeholder="Enter city name"
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <button onClick={getWeather}>Search</button>

        {error && <p className="error">{error}</p>}

        {weather && weather.main && (
          <div className="weather-info">
            <h2>{weather.name}</h2>

            <p>Temperature: {weather.main.temp} °C</p>

            <p>Humidity: {weather.main.humidity}%</p>

            <p>Weather: {weather.weather[0].main}</p>

            <p>Wind Speed: {weather.wind.speed} km/h</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
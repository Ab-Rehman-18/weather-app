import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const handleCityChange = (e) => setCity(e.target.value);
  const handleCountryChange = (e) => setCountry(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `https://p2pclouds.up.railway.app/v1/learn/weather?city=${city}&country=${country}`
      );
      setWeatherData(response.data.current);
    } catch (error) {
      alert("City or country not found!");
      setWeatherData(null);
    }
  };

  return (
    <div className="app">
      <div className="weather-box">
        <h1>Weather App</h1>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Enter City"
            value={city}
            onChange={handleCityChange}
          />
          <input
            type="text"
            placeholder="Enter Country"
            value={country}
            onChange={handleCountryChange}
          />
          <button type="submit">Get Weather</button>
        </form>

        {weatherData && (
          <div className="weather-info">
            <div className="info-box">Temperature: {weatherData.temp_c}°C</div>
            <div className="info-box">Humidity: {weatherData.humidity}%</div>
            <div className="info-box">Feels Like: {weatherData.feelslike_c}°C</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

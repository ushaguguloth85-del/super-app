import { useEffect, useState } from "react";
import axios from "axios";

function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "40ec29fdd736d88d65f37b382b7075c9";

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=Hyderabad&units=metric&appid=${API_KEY}`
        );

        console.log(response.data);
        setWeather(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load weather widget");
      }
    };

    fetchWeather();
  }, []);

  if (error) {
    return <h3>{error}</h3>;
  }

  if (!weather) {
    return <h3>Loading Weather...</h3>;
  }

  return (
    <div>
      <h2>Weather Widget</h2>

      <p>Temperature: {weather.main.temp}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Pressure: {weather.main.pressure} hPa</p>
      <p>Wind Speed: {weather.wind.speed} m/s</p>
      <p>Condition: {weather.weather[0].main}</p>
    </div>
  );
}

export default WeatherWidget;
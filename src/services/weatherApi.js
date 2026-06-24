import axios from "axios";

const API_KEY = "40ec29fdd736d88d65f37b382b7075c9";

export const getWeather = async () => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=Hyderabad&units=metric&appid=${API_KEY}`
  );

  return response.data;
};
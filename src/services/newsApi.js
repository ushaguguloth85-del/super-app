import axios from "axios";

const API_KEY = "394d7cdc54824f4095769d1ac040e233";

export const getNews = async () => {
  const response = await axios.get(
    `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`
  );

  return response.data.articles;
};
import axios from "axios";

const API_KEY = "acc32d57";

export const searchMovies = async (query) => {
  const response = await axios.get(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
  );

  return response.data.Search || [];
};

export const getMovieDetails = async (id) => {
  const response = await axios.get(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
  );

  return response.data;
};

console.log("movieApi loaded");
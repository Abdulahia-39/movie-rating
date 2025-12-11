const axios = require("axios");
require("dotenv").config();

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_ACCESS_TOKEN = process.env.TMDB_BEARER_TOKEN;

if (!TMDB_ACCESS_TOKEN) {
  throw new Error("TMDB_BEARER_TOKEN not set in environment variables");
}

// Create an Axios instance with a common configuration
const tmdbClient = axios.create({
  baseURL: TMDB_BASE_URL,
  headers: {
    Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`,
    "Content-Type": "application/json",
  },
});

let imageConfig = null; // Will store the configuration data

// Fetches the base URL and sizes for images from TMDB.

async function fetchImageConfig() {
  if (imageConfig) return imageConfig; // Return cached config if available

  try {
    const response = await tmdbClient.get("/configuration");
    imageConfig = response.data.images;
    console.log("TMDB Image Configuration loaded successfully.");
    return imageConfig;
  } catch (error) {
    console.error("Failed to load TMDB Image Configuration:", error.message);
    throw new Error("Critical: Failed to load TMDB image configuration.");
  }
}

function getImageUrl(filePath, size = "w500") {
  if (!filePath || !imageConfig) {
    return null;
  }
  const baseUrl = imageConfig.secure_base_url;

  return `${baseUrl}${size}${filePath}`;
}

async function searchMovie(query) {
  try {
    const response = await tmdbClient.get("/search/movie", {
      params: { query: query },
    });
    console.log("TMDB Search Results:", response.data.results[0]);
    const data = response.data;
    return data.results;
  } catch (error) {
    console.error(
      "TMDB Search Error:",
      error.response ? error.response.data : error.message
    );
    throw new Error("Failed to fetch data from TMDB");
  }
}

async function getTopRatedMovies() {
  try {
    const response = await tmdbClient.get("/movie/top_rated");
    return response.data;
  } catch (error) {
    console.error(
      "TMDB Top Rated Error:",
      error.response ? error.response.data : error.message
    );
    throw new Error("Failed to fetch top-rated movies from TMDB");
  }
}

async function fetchGenres(genreId) {
  try {
    const response = await tmdbClient.get("/discover/movie", {
      params: {
        with_genres: genreId,
        sort_by: "popularity.desc",
      },
    });
    return response.data;
  } catch (error) {
    console.error(
      "TMDB Top Rated Error:",
      error.response ? error.response.data : error.message
    );
    throw new Error("Failed to fetch genre from TMDB");
  }
}

module.exports = {
  searchMovie,
  getImageUrl,
  fetchImageConfig,
  getTopRatedMovies,
  fetchGenres,
};

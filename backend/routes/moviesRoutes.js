const express = require("express");
const movieRouter = express.Router();

const {
  searchMovie,
  getTopRatedMovies,
  fetchGenres,
} = require("../controllers/tmdbService.js");

movieRouter.get("/search/movies", async (req, res) => {
  const query = req.query.q;

  // console.log("Received search query:", query);

  if (!query) {
    return res.status(400).json({ error: "Search query 'q' is required." });
  }

  try {
    const results = await searchMovie(query);

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

movieRouter.get("/movies/top-rated", async (req, res) => {
  try {
    const results = await getTopRatedMovies();
    res.json(results.results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

movieRouter.get("/movies/genre/:genreId", async (req, res) => {
  const genreId = req.params.genreId;

  try {
    const results = await fetchGenres(genreId);
    res.json(results.results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = movieRouter;

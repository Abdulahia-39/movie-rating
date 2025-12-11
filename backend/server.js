const express = require("express");
const movieRouter = require("./routes/moviesRoutes.js");
const tmdbService = require("./controllers/tmdbService.js");

const PORT = process.env.PORT || 3000;
const app = express();

require("dotenv").config();

app.use(express.json());

app.use("/api", movieRouter);

async function startServer() {
  try {
    // ⭐️ Critical Step: Fetch image configuration before starting to listen
    await tmdbService.fetchImageConfig();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(
      "Server failed to start due to configuration error:",
      error.message
    );
    process.exit(1); // Exit the process if configuration fails
  }
}

startServer();

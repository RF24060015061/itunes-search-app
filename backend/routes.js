const express = require("express"); // Import Express framework
const axios = require("axios"); // Import Axios for making HTTP requests
const jwtMiddleware = require("./jwtMiddleware"); // Import JWT middleware for route protection

const router = express.Router(); // Create a new Express router instance

// Protected search route
// Requires valid JWT token (checked by jwtMiddleware)
// Handles GET requests to /api/search?term=...&media=...
router.get("/search", jwtMiddleware, async (req, res) => {
  // Extract search parameters from query string
  const { term, media } = req.query;

  try {
    // Call the iTunes Search API with the given parameters and a limit of 20 results
    const response = await axios.get("https://itunes.apple.com/search", {
      params: { term, media, limit: 20 },
    });

    // Send back only the 'results' array from the iTunes API response
    res.json(response.data.results);
  } catch (error) {
    // If the external API call fails, respond with status 500 and error message
    res.status(500).json({ error: "Failed to fetch from iTunes API" });
  }
});

// Public route to issue a JWT token
// This token is required to authorize calls to protected routes like /search
router.get("/token", (req, res) => {
  const token = require("jsonwebtoken").sign(
    { user: "guest" }, // Payload: in this case just a dummy user object
    process.env.JWT_SECRET // Secret key to sign the token, stored in .env
  );
  // Return the signed JWT token as JSON
  res.json({ token });
});

module.exports = router; // Export the router to be used in the main server file

// Load environment variables from .env file into process.env
require("dotenv").config();

const express = require("express"); // Import Express framework
const cors = require("cors"); // Import CORS middleware to enable Cross-Origin Resource Sharing
const app = express(); // Create an Express application instance

const routes = require("./routes"); // Import routes defined in routes.js

// Enable CORS for all routes to allow frontend (likely running on another port) to access this backend
app.use(cors());

// Middleware to parse incoming JSON requests and populate req.body
app.use(express.json());

// Mount all routes from the routes.js file under the /api path
app.use("/api", routes);

// Use PORT from environment variables or default to 5000
const PORT = process.env.PORT || 5000;

// Start the Express server and listen on the defined port
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

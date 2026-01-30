const jwt = require("jsonwebtoken"); // Import the jsonwebtoken library to verify JWT tokens

module.exports = (req, res, next) => {
  // Extract the token from the Authorization header (expected format: "Bearer <token>")
  const token = req.headers.authorization?.split(" ")[1];

  // If no token is found, respond with 403 Forbidden
  if (!token) return res.status(403).json({ message: "No token provided" });

  try {
    // Verify the token using the secret key stored in environment variables
    // This will throw an error if the token is invalid or expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded token payload to the request object for use in later middleware/routes
    req.user = decoded;

    // Call next middleware or route handler if token is valid
    next();
  } catch {
    // If token verification fails, respond with 401 Unauthorized
    return res.status(401).json({ message: "Invalid token" });
  }
};

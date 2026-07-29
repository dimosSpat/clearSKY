/**
 * ============================================================
 * Authentication Middleware
 * ============================================================
 *
 * This middleware protects routes by checking whether
 * the client has provided a valid JWT.
 *
 * If the token is valid:
 *  - The user's information is attached to req.user.
 *  - The request continues to the controller.
 *
 * If the token is missing or invalid:
 *  - A 401 Unauthorized response is returned.
 */

const jwt = require("jsonwebtoken");

const authenticate = (req, res, next) => {

  // Read the Authorization header.
  const authHeader = req.headers.authorization;

  // Check if the header exists and starts with "Bearer ".
  if (!authHeader || !authHeader.startsWith("Bearer ")) {

    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided.",
    });

  }

  // Extract only the token.
  const token = authHeader.split(" ")[1];

  try {

    // Verify the JWT.
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Store the authenticated user's information.
    req.user = decoded;

    // Continue to the next middleware or controller.
    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });

  }

};

module.exports = authenticate;
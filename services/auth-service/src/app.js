/**
 * ============================================================
 * Express Application
 * ============================================================
 *
 * app.js is responsible for configuring Express.
 *
 * It does NOT start the server.
 * Instead, it:
 *
 * ✔ Creates the Express application
 * ✔ Registers middleware
 * ✔ Registers routes
 *
 * server.js imports this file and starts listening.
 */

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

/**
 * ------------------------------------------------------------
 * Middleware
 * ------------------------------------------------------------
 */

// Allows requests from the frontend.
app.use(cors());

// Adds common security headers.
app.use(helmet());

// Logs incoming HTTP requests.
app.use(morgan("dev"));

// Parses JSON request bodies.
app.use(express.json());

/**
 * ============================================================
 * API Routes
 * ============================================================
 */

app.use("/api/auth", authRoutes);

module.exports = app;
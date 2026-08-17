/**
 * ============================================================
 * API Gateway
 * ============================================================
 *
 * This Express application receives every request from
 * the frontend and forwards it to the appropriate
 * microservice.
 */

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const gradeRoutes = require("./routes/gradeRoutes");
const semesterRoutes = require("./routes/semesterRoutes");

const app = express();

/**
 * ------------------------------------------------------------
 * Global Middleware
 * ------------------------------------------------------------
 */

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
// Do NOT parse JSON globally before proxy routes.
// The downstream microservices will handle JSON parsing.

/**
 * ------------------------------------------------------------
 * Health Check
 * ------------------------------------------------------------
 */

app.get("/", (req, res) => {
  res.json({
    service: "API Gateway",
    status: "Running",
  });
});

/**
 * ------------------------------------------------------------
 * Routes
 * ------------------------------------------------------------
 */

app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.originalUrl);
    next();
});

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/grades", gradeRoutes);
app.use("/api/semesters", semesterRoutes);

module.exports = app;
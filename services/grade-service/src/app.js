/**
 * ============================================================
 * Grade Service
 * ============================================================
 *
 * This Express application handles HTTP requests
 * belonging to grades.
 */

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const gradeRoutes = require("./routes/gradeRoutes");


const app = express();

/**
 * ------------------------------------------------------------
 * Global Middleware
 * ------------------------------------------------------------
 */

/**
 * Allows requests from our frontend/API Gateway.
 */
app.use(cors());

/**
 * Adds security-related HTTP headers.
 */
app.use(helmet());

/**
 * Logs incoming HTTP requests.
 */
app.use(morgan("dev"));

/**
 * Allows Express to read JSON request bodies.
 *
 * Example:
 *
 * {
 *     "value": 8.5,
 *     "courseId": 1,
 *     "studentId": 2
 * }
 */
app.use(express.json());

/**
 * ------------------------------------------------------------
 * Health Check
 * ------------------------------------------------------------
 *
 * This endpoint allows us to quickly check whether
 * the Grade Service is running.
 */
app.get("/", (req, res) => {

    res.json({

        service: "Grade Service",

        status: "Running"

    });

});

/**
 * ------------------------------------------------------------
 * Routes
 * ------------------------------------------------------------
 */
app.use("/api/grades", gradeRoutes);


/**
 * Export the Express application.
 */
module.exports = app;
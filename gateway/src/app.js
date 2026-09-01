const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const gradeRoutes = require("./routes/gradeRoutes");
const semesterRoutes = require("./routes/semesterRoutes");

const authenticate = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
/**
 * ------------------------------------------------------------
 * Health Check
 * ------------------------------------------------------------
 */

app.get("/", (req, res) => {
    res.json({
        service: "API Gateway",
        status: "Running"
    });
});

/**
 * ------------------------------------------------------------
 * Logging
 * ------------------------------------------------------------
 */

app.use((req, res, next) => {

    console.log(
        "Incoming request:",
        req.method,
        req.originalUrl
    );

    next();

});

/**
 * ------------------------------------------------------------
 * Routes
 * ------------------------------------------------------------
 */

app.use("/api/auth", authRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/semesters", semesterRoutes);

/**
 * Grades require authentication.
 */
app.use(
    "/api/grades",
    authenticate,
    gradeRoutes
);

module.exports = app;
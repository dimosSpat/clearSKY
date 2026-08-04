/**
 * ============================================================
 * Course Service
 * ============================================================
 */

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();

const semesterRoutes = require("./routes/semesterRoutes");
const courseRoutes = require("./routes/courseRoutes");
const errorHandler = require("./middleware/errorHandler");

/**
 * Global Middleware
 */

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

/**
 * Health Check
 */

app.get("/", (req, res) => {

    res.json({

        service: "Course Service",

        status: "Running"

    });

});

app.use("/api/semesters", semesterRoutes);
app.use("/api/courses", courseRoutes);

app.use(errorHandler);

module.exports = app;
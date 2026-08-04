const express = require("express");

const router = express.Router();

const courseController = require("../controllers/courseController");

const {
    createCourseValidation
} = require("../validators/courseValidator");

router.post(
    "/",
    createCourseValidation,
    courseController.createCourse
);

router.get(
    "/",
    courseController.getAllCourses
);

module.exports = router;
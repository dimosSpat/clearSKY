const express = require("express");

const router = express.Router();

const courseController = require("../controllers/courseController");

const {
    createCourseValidation
} = require("../validators/courseValidator");

const {
    getCoursesValidation
} = require("../validators/courseQueryValidator");

router.post(
    "/",
    createCourseValidation,
    courseController.createCourse
);

router.get(
    "/",
    courseController.getAllCourses
);

router.get(
    "/:id",
    courseController.getCourseById
);

router.put(
    "/:id",
    createCourseValidation,
    courseController.updateCourse
);

router.delete(
    "/:id",
    courseController.deleteCourse
);

router.get(
    "/",
    getCoursesValidation,
    courseController.getAllCourses
);

module.exports = router;
const express = require("express");

const router = express.Router();

const semesterController = require("../controllers/semesterController");

const {
    createSemesterValidation
} = require("../validators/semesterValidator");

router.post(
    "/",
    createSemesterValidation,
    semesterController.createSemester
);

router.get(
    "/",
    semesterController.getAllSemesters
);

router.get(
    "/:id",
    semesterController.getSemesterById
);

router.put(
    "/:id",
    createSemesterValidation,
    semesterController.updateSemester
);

router.delete(
    "/:id",
    semesterController.deleteSemester
);

module.exports = router;
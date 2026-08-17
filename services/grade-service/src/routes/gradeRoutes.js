/**
 * ============================================================
 * Grade Routes
 * ============================================================
 *
 * This file defines the HTTP endpoints for grades.
 */

const express = require("express");

const router = express.Router();


/**
 * Grade Controller
 */

const gradeController = require("../controllers/gradeController");


/**
 * Grade Validators
 */

const {
    createGradeValidation,
    updateGradeValidation
} = require("../validators/gradeValidator");


/**
 * ============================================================
 * CREATE
 * ============================================================
 *
 * POST /api/grades
 *
 * Creates a new grade.
 */

router.post(
    "/",
    createGradeValidation,
    gradeController.createGrade
);


/**
 * ============================================================
 * GET ALL
 * ============================================================
 *
 * GET /api/grades
 *
 * Returns all grades.
 */

router.get(
    "/",
    gradeController.getAllGrades
);


/**
 * ============================================================
 * GET ONE
 * ============================================================
 *
 * GET /api/grades/:id
 *
 * Returns one grade by ID.
 *
 * IMPORTANT:
 * This route must come AFTER "/".
 */

router.get(
    "/:id",
    gradeController.getGradeById
);


/**
 * ============================================================
 * UPDATE
 * ============================================================
 *
 * PUT /api/grades/:id
 *
 * Updates an existing grade.
 */

router.put(
    "/:id",
    updateGradeValidation,
    gradeController.updateGrade
);


/**
 * ============================================================
 * DELETE
 * ============================================================
 *
 * DELETE /api/grades/:id
 *
 * Deletes an existing grade.
 */

router.delete(
    "/:id",
    gradeController.deleteGrade
);




/**
 * Export router
 */

module.exports = router;
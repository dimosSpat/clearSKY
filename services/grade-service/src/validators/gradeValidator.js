/**
 * ============================================================
 * Grade Validation
 * ============================================================
 *
 * This file validates incoming grade requests before they
 * reach the controller/service layer.
 *
 * Why do we validate here?
 *
 * We don't want invalid data such as:
 *
 *     value: 50
 *     studentId: -1
 *     courseId: "hello"
 *
 * reaching our database.
 */

const { body } = require("express-validator");

/**
 * ============================================================
 * Create Grade Validation
 * ============================================================
 *
 * Used when creating a new grade.
 */

const createGradeValidation = [

    /**
     * --------------------------------------------------------
     * Grade Value
     * --------------------------------------------------------
     *
     * Grades in clearSKY use a 0-10 scale.
     */
    body("value")
        .isFloat({ min: 0, max: 10 })
        .withMessage("Grade must be between 0 and 10."),

    /**
     * --------------------------------------------------------
     * Student ID
     * --------------------------------------------------------
     *
     * The ID must be a positive integer.
     */
    body("studentId")
        .isInt({ min: 1 })
        .withMessage("Student ID must be a positive integer."),

    /**
     * --------------------------------------------------------
     * Course ID
     * --------------------------------------------------------
     *
     * The ID must also be a positive integer.
     */
    body("courseId")
        .isInt({ min: 1 })
        .withMessage("Course ID must be a positive integer.")

];

/**
 * ============================================================
 * Update Grade Validation
 * ============================================================
 *
 * Used when updating an existing grade.
 *
 * For now we only allow the grade value to be changed.
 *
 * We don't want somebody accidentally changing the grade
 * from one student/course to another.
 */

const updateGradeValidation = [

    body("value")
        .isFloat({ min: 0, max: 10 })
        .withMessage("Grade must be between 0 and 10.")

];

/**
 * Export validators
 */

module.exports = {

    createGradeValidation,

    updateGradeValidation

};
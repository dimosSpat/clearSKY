/**
 * ============================================================
 * Semester Validation
 * ============================================================
 */

const { body } = require("express-validator");

const createSemesterValidation = [

    body("name")
        .trim()
        .notEmpty()
        .withMessage("Semester name is required"),

    body("startDate")
        .isDate()
        .withMessage("Start date is invalid"),

    body("endDate")
        .isDate()
        .withMessage("End date is invalid")

];

module.exports = {
    createSemesterValidation
};
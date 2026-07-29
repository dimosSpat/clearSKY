/**
 * ============================================================
 * Authentication Validation
 * ============================================================
 *
 * This file validates incoming requests before they reach
 * the controller.
 *
 * Why?
 * We don't want invalid data reaching our database.
 */

const { body } = require("express-validator");

const registerValidation = [
  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required"),

  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required"),

  body("email")
    .isEmail()
    .withMessage("Please enter a valid email"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("role")
    .optional()
    .isIn(["STUDENT", "INSTRUCTOR", "ADMIN"])
    .withMessage("Invalid role"),
];

const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Please enter a valid email"),

  body("password")
    .notEmpty()
    .withMessage("Password is required"),
];


module.exports = {
  registerValidation,
  loginValidation,
};
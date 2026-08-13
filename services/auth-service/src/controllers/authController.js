/**
 * ============================================================
 * Authentication Controller
 * ============================================================
 *
 * A controller contains the business logic for a request.
 */

const { validationResult } = require("express-validator");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const authService = require("../services/authService");

/**
 * ------------------------------------------------------------
 * Register User
 * ------------------------------------------------------------
 */
const register = async (req, res, next) => {

    try {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                success: false,
                errors: errors.array(),
            });

        }

        const user = await authService.registerUser(req.body);

        return res.status(201).json({

            success: true,

            message: "User registered successfully.",

            user: {

                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt

            }

        });

    } catch (error) {

        next(error);

    }

};

/**
 * ============================================================
 * Login User
 * ============================================================
 */
const login = async (req, res) => {

    console.log("Request body:", req.body);

    try {

        const errors = validationResult(req);

        console.log("2. Validation completed");

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        console.log("3. Calling authService.loginUser()");

        const token = await authService.loginUser(req.body);

        console.log("4. Token generated");

        return res.json({
            success: true,
            message: "Login successful.",
            token
        });

    } catch (error) {

        console.log("5. Entered catch block");
        console.error(error);

        if (error.message === "INVALID_CREDENTIALS") {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
};


/**
 * ============================================================
 * Get Current User
 * ============================================================
 *
 * This endpoint simply returns the information
 * stored inside the JWT.
 */
const getMe = async (req, res) => {

  return res.status(200).json({

    success: true,

    user: req.user,

  });

};

/**
 * ============================================================
 * Admin Dashboard
 * ============================================================
 *
 * This endpoint is only accessible
 * by administrators.
 */

const adminDashboard = (req, res) => {

    return res.json({

        success: true,

        message: "Welcome Admin!",

        user: req.user

    });

};

/**
 * ============================================================
 * Get User By ID
 * ============================================================
 *
 * This endpoint is used by other microservices.
 *
 * Example:
 *
 * GET /api/auth/users/1
 *
 * The Grade Service can use this endpoint to check whether
 * a student exists before creating a grade.
 *
 * This keeps the databases separated.
 *
 * Grade Service does NOT directly access the Auth database.
 */

const getUserById = async (req, res, next) => {

    try {

        /**
         * Get the user ID from the URL.
         */

        const { id } = req.params;


        /**
         * Find the user in the Auth Service database.
         */

        const user = await User.findByPk(id);


        /**
         * User doesn't exist.
         */

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User not found."

            });

        }


        /**
         * Return only information that other services
         * actually need.
         *
         * NEVER return the password.
         */

        return res.status(200).json({

            success: true,

            user: {

                id: user.id,

                firstName: user.firstName,

                lastName: user.lastName,

                email: user.email,

                role: user.role

            }

        });

    } catch (error) {

        next(error);

    }

};

module.exports = {
    register,
    login,
    getMe,
    adminDashboard,
    getUserById
};
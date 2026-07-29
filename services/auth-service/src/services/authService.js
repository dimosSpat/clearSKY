/**
 * ============================================================
 * Authentication Service
 * ============================================================
 *
 * This file contains the application's business logic.
 *
 * Unlike the controller, this file knows nothing about
 * Express, req, or res.
 *
 * It simply performs operations and returns data.
 */

const User = require("../models/User");
const jwt = require("jsonwebtoken");

/**
 * ============================================================
 * Register a new user
 * ============================================================
 */
const registerUser = async (userData) => {

    const {
        firstName,
        lastName,
        email,
        password,
        role,
    } = userData;

    /**
     * Check if the email already exists.
     */
    const existingUser = await User.findOne({
        where: { email }
    });

    if (existingUser) {
       const ConflictError = require("../errors/ConflictError");

  

      throw new ConflictError("Email already registered.");
    }

    /**
     * Create the user.
     *
     * Password hashing happens automatically
     * in the Sequelize hook.
     */
    const user = await User.create({
        firstName,
        lastName,
        email,
        password,
        role
    });

    return user;

};

/**
 * ============================================================
 * Login User
 * ============================================================
 */
const loginUser = async ({ email, password }) => {

    const user = await User.findOne({
        where: { email }
    });

    if (!user) {
        const UnauthorizedError = require("../errors/UnauthorizedError");

        throw new UnauthorizedError(
        "Invalid email or password."
);
    }

    const passwordMatches =
        await user.comparePassword(password);

    if (!passwordMatches) {
        throw new Error("INVALID_CREDENTIALS");
    }

    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );

    return token;

};

module.exports = {
    registerUser,
    loginUser
};


/**
 * ============================================================
 * Auth Service Client
 * ============================================================
 *
 * Grade Service uses this client to communicate with the
 * Authentication Service.
 *
 * We use it to verify that a student/user exists before
 * creating a grade.
 */

const axios = require("axios");


/**
 * Auth Service URL
 *
 * This comes from the Grade Service .env file.
 */

const AUTH_SERVICE_URL =
    process.env.AUTH_SERVICE_URL || "http://localhost:5001";


/**
 * ============================================================
 * Get User By ID
 * ============================================================
 *
 * IMPORTANT:
 *
 * At the moment, our Auth Service has /api/auth/me,
 * which requires a JWT.
 *
 * We therefore need a service-to-service endpoint that
 * can retrieve a user by ID.
 */

const getUserById = async (userId) => {

    try {

        const response = await axios.get(

            `${AUTH_SERVICE_URL}/api/auth/users/${userId}`

        );

        return response.data;

    } catch (error) {

        /**
         * A 404 means the user does not exist.
         */

        if (error.response?.status === 404) {

            return null;

        }

        /**
         * Any other error is unexpected.
         */

        throw error;

    }

};


module.exports = {

    getUserById

};
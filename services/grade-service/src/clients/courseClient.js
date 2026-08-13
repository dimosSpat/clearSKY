/**
 * ============================================================
 * Course Service Client
 * ============================================================
 *
 * This file is responsible for communicating with the
 * Course Service.
 *
 * Grade Service does NOT directly access the Course database.
 *
 * Instead:
 *
 * Grade Service
 *      |
 *      | HTTP request
 *      v
 * Course Service
 *
 * This keeps our microservices independent.
 */

const axios = require("axios");


/**
 * ============================================================
 * Course Service URL
 * ============================================================
 *
 * This value comes from the Grade Service .env file.
 *
 * Example:
 *
 * COURSE_SERVICE_URL=http://localhost:5002
 */

const COURSE_SERVICE_URL =
    process.env.COURSE_SERVICE_URL || "http://localhost:5002";


/**
 * ============================================================
 * Get Course By ID
 * ============================================================
 *
 * Sends a request to the Course Service asking for
 * a specific course.
 *
 * Example:
 *
 * getCourseById(1)
 *
 * sends:
 *
 * GET http://localhost:5002/api/courses/1
 */

const getCourseById = async (courseId) => {

    try {

        /**
         * Ask the Course Service for the course.
         */

        const response = await axios.get(

            `${COURSE_SERVICE_URL}/api/courses/${courseId}`

        );


        /**
         * Return the response from Course Service.
         */

        return response.data;

    } catch (error) {

        /**
         * ----------------------------------------------------
         * Course doesn't exist
         * ----------------------------------------------------
         *
         * If Course Service returns 404, return null.
         *
         * The Grade Service can then decide what to do.
         */

        if (error.response?.status === 404) {

            return null;

        }


        /**
         * ----------------------------------------------------
         * Unexpected error
         * ----------------------------------------------------
         *
         * For example:
         *
         * - Course Service is offline
         * - Wrong port
         * - Network error
         */

        throw error;

    }

};


/**
 * ============================================================
 * Export
 * ============================================================
 */

module.exports = {

    getCourseById

};
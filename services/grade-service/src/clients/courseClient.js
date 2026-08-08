/**
 * ============================================================
 * Course Service Client
 * ============================================================
 *
 * This file is responsible for communicating with the
 * Course Service.
 *
 * Grade Service should not know how the Course Service
 * internally works.
 *
 * It only needs to know:
 *
 *     "Give me course X."
 *
 * This is one of the important ideas behind microservices.
 */

const axios = require("axios");
const courseClient = require("../clients/courseClient");

/**
 * ============================================================
 * Course Service URL
 * ============================================================
 *
 * The URL comes from the environment variables.
 *
 * Example:
 *
 * COURSE_SERVICE_URL=http://localhost:5002
 */

const COURSE_SERVICE_URL =
    process.env.COURSE_SERVICE_URL || "http://localhost:5002";


/**
 * ============================================================
 * Create Grade
 * ============================================================
 *
 * Before creating a grade, we verify that the course exists.
 *
 * IMPORTANT:
 *
 * Grade Service does NOT directly access the Course database.
 *
 * Instead:
 *
 * Grade Service
 *       ↓
 * HTTP request
 *       ↓
 * Course Service
 */

const createGrade = async (data) => {

    /**
     * --------------------------------------------------------
     * Verify Course
     * --------------------------------------------------------
     */

    const course = await courseClient.getCourseById(

        data.courseId

    );


    /**
     * If the Course Service couldn't find the course,
     * stop the operation.
     */

    if (!course) {

        const error = new Error("COURSE_NOT_FOUND");

        throw error;

    }


    /**
     * --------------------------------------------------------
     * Create Grade
     * --------------------------------------------------------
     *
     * Only create the grade after the course has been
     * successfully verified.
     */

    const grade = await Grade.create({

        value: data.value,

        studentId: data.studentId,

        courseId: data.courseId

    });


    /**
     * Return the newly created grade.
     */

    return grade;

};


/**
 * Export the client function.
 */

module.exports = {

    getCourseById

};
/**
 * ============================================================
 * Grade Controller
 * ============================================================
 *
 * The controller is responsible for handling HTTP requests.
 *
 * It sits between:
 *
 *     Route
 *       ↓
 *   Controller
 *       ↓
 *    Service
 *       ↓
 *     Model
 *
 * The controller should NOT contain database logic.
 * That belongs inside gradeService.js.
 */

const { validationResult } = require("express-validator");

const gradeService = require("../services/gradeService");


/**
 * ============================================================
 * Create Grade
 * ============================================================
 *
 * POST /api/grades
 *
 * Example request body:
 *
 * {
 *     "value": 8.5,
 *     "studentId": 1,
 *     "courseId": 2
 * }
 */

const createGrade = async (req, res, next) => {

    /**
     * --------------------------------------------------------
     * Validate request
     * --------------------------------------------------------
     *
     * The validation middleware runs before this controller.
     *
     * If validation failed, return HTTP 400.
     */

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }


    try {

        /**
         * Send the request data to the service.
         */

        const grade = await gradeService.createGrade(req.body);


        /**
         * Return the newly created grade.
         */

        return res.status(201).json({

            success: true,

            grade

        });

    } catch (error) {

        /**
         * Course doesn't exist.
         */

        if (error.message === "COURSE_NOT_FOUND") {

            return res.status(404).json({

                success: false,

                message: "Course not found."

            });

            }

            if (error.message === "STUDENT_NOT_FOUND") {

            return res.status(404).json({

                success: false,

                message: "Student not found."

            });

        }


        /**
         * Any unexpected error goes to the
         * global error handler.
         */

        next(error);

    }

};


/**
 * ============================================================
 * Get All Grades
 * ============================================================
 *
 * GET /api/grades
 *
 * Optional query parameters:
 *
 *     ?studentId=1
 *     ?courseId=2
 *     ?page=1
 *     ?limit=10
 *     ?sort=value
 *     ?order=DESC
 */

const getAllGrades = async (req, res, next) => {

    try {

        /**
         * Send query parameters to the service.
         *
         * req.query contains everything after "?".
         */

        const result = await gradeService.getAllGrades(

            req.query

        );


        /**
         * Return the grades and pagination information.
         */

        return res.status(200).json({

            success: true,

            ...result

        });

    } catch (error) {

        next(error);

    }

};


/**
 * ============================================================
 * Get Grade By ID
 * ============================================================
 *
 * GET /api/grades/:id
 *
 * Example:
 *
 * GET /api/grades/1
 */

const getGradeById = async (req, res, next) => {

    try {

        /**
         * Get the ID from the URL.
         */

        const { id } = req.params;


        /**
         * Ask the service to find the grade.
         */

        const grade = await gradeService.getGradeById(id);


        /**
         * Grade doesn't exist.
         */

        if (!grade) {

            return res.status(404).json({

                success: false,

                message: "Grade not found."

            });

        }


        /**
         * Return the grade.
         */

        return res.status(200).json({

            success: true,

            grade

        });

    } catch (error) {

        next(error);

    }

};


/**
 * ============================================================
 * Update Grade
 * ============================================================
 *
 * PUT /api/grades/:id
 *
 * Example request body:
 *
 * {
 *     "value": 9
 * }
 */

const updateGrade = async (req, res, next) => {

    /**
     * --------------------------------------------------------
     * Validate request
     * --------------------------------------------------------
     */

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }


    try {

        /**
         * Get the ID from the URL.
         */

        const { id } = req.params;


        /**
         * Update the grade through the service.
         */

        const grade = await gradeService.updateGrade(

            id,

            req.body

        );


        /**
         * Grade doesn't exist.
         */

        if (!grade) {

            return res.status(404).json({

                success: false,

                message: "Grade not found."

            });

        }


        /**
         * Return the updated grade.
         */

        return res.status(200).json({

            success: true,

            message: "Grade updated successfully.",

            grade

        });

    } catch (error) {

        next(error);

    }

};


/**
 * ============================================================
 * Delete Grade
 * ============================================================
 *
 * DELETE /api/grades/:id
 *
 * Example:
 *
 * DELETE /api/grades/1
 */

const deleteGrade = async (req, res, next) => {

    try {

        /**
         * Get the grade ID.
         */

        const { id } = req.params;


        /**
         * Delete through the service.
         */

        const grade = await gradeService.deleteGrade(id);


        /**
         * Grade doesn't exist.
         */

        if (!grade) {

            return res.status(404).json({

                success: false,

                message: "Grade not found."

            });

        }


        /**
         * Successfully deleted.
         *
         * 200 is useful here because we're returning
         * a confirmation message.
         */

        return res.status(200).json({

            success: true,

            message: "Grade deleted successfully."

        });

    } catch (error) {

        next(error);

    }

};


/**
 * ============================================================
 * Export Controllers
 * ============================================================
 */

module.exports = {

    createGrade,

    getAllGrades,

    getGradeById,

    updateGrade,

    deleteGrade

};
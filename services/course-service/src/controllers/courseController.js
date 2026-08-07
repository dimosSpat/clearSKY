const { validationResult } = require("express-validator");

const courseService = require("../services/courseService");
const asyncHandler = require("../utils/asyncHandler");


/**
 * ============================================================
 * Create Course
 * ============================================================
 */
const createCourse = async (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }

    try {

        const course = await courseService.createCourse(req.body);

        return res.status(201).json({

            success: true,

            course

        });

    } catch (error) {

        next(error);

    }

};

/**
 * ============================================================
 * Get All Courses
 * ============================================================
 */
/**
 * ============================================================
 * Get All Courses
 * ============================================================
 *
 * Returns a paginated list of courses.
 * Supports searching, filtering and sorting.
 */
const getAllCourses = asyncHandler(async (req, res) => {

    /**
     * --------------------------------------------------------
     * Check Query Validation
     * --------------------------------------------------------
     *
     * express-validator stores validation errors inside
     * the current request.
     */
    const errors = validationResult(req);

    /**
     * If validation failed, stop here.
     *
     * We DO NOT call the service.
     */
    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }

    /**
     * --------------------------------------------------------
     * Get Courses
     * --------------------------------------------------------
     *
     * Only valid query parameters reach the service.
     */
    const courses =
        await courseService.getAllCourses(req.query);

    /**
     * --------------------------------------------------------
     * Send Response
     * --------------------------------------------------------
     */

    return res.status(200).json({

        success: true,

        courses

    });

});

const getCourseById = asyncHandler(async (req, res) => {

    const course = await courseService.getCourseById(req.params.id);

    return res.json({

        success: true,

        course

    });

});

const updateCourse = asyncHandler(async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }

    const course = await courseService.updateCourse(

        req.params.id,
        req.body

    );

    return res.json({

        success: true,

        course

    });

});

const deleteCourse = asyncHandler(async (req, res) => {

    await courseService.deleteCourse(req.params.id);

    return res.json({

        success: true,

        message: "Course deleted successfully."

    });

});



module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};
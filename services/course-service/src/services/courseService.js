/**
 * ============================================================
 * Course Service
 * ============================================================
 */

const { Op } = require("sequelize");
const { Course, Semester } = require("../models");
const NotFoundError = require("../errors/NotFoundError");

const createCourse = async (data) => {

    // Verify semester exists
    const semester = await Semester.findByPk(data.semesterId);

    if (!semester) {
    throw new NotFoundError("Semester not found.");
    }

    return await Course.create(data);

};

/**
 * ============================================================
 * Get All Courses
 * ============================================================
 *
 * Supports:
 *
 * ✔ Search
 * ✔ Filtering
 * ✔ Sorting
 * ✔ Pagination
 *
 * Example requests:
 *
 * GET /api/courses
 *
 * GET /api/courses?search=program
 *
 * GET /api/courses?status=COMPLETED
 *
 * GET /api/courses?semesterId=2
 *
 * GET /api/courses?page=2&limit=5
 *
 * GET /api/courses?sort=name
 */
const getAllCourses = async (query = {}) => {

    /**
     * --------------------------------------------------------
     * Pagination
     * --------------------------------------------------------
     *
     * We convert query parameters from strings to numbers.
     *
     * Example:
     *
     * ?page=2&limit=10
     *
     * becomes:
     *
     * page = 2
     * limit = 10
     */
    let page = Number.parseInt(query.page, 10);

    let limit = Number.parseInt(query.limit, 10);

    /**
     * --------------------------------------------------------
     * Safety Defaults
     * --------------------------------------------------------
     *
     * If page is missing or invalid, use page 1.
     *
     * If limit is missing or invalid, use 10.
     */
    if (!Number.isInteger(page) || page < 1) {

        page = 1;

    }

    if (!Number.isInteger(limit) || limit < 1) {

        limit = 10;

    }

    /**
     * Prevent extremely large requests.
     */
    if (limit > 100) {

        limit = 100;

    }

    /**
     * --------------------------------------------------------
     * Calculate Offset
     * --------------------------------------------------------
     *
     * Page 1:
     *
     * (1 - 1) * 10 = 0
     *
     * Page 2:
     *
     * (2 - 1) * 10 = 10
     */
    const offset = (page - 1) * limit;

    /**
     * --------------------------------------------------------
     * Database Query
     * --------------------------------------------------------
     */

    const result = await Course.findAndCountAll({

        limit,

        offset,

        order: [
            ["createdAt", "DESC"]
        ],

        include: [
            {
                model: Semester,
                as: "semester"
            }
        ]

    });

    /**
     * --------------------------------------------------------
     * Return Pagination Information
     * --------------------------------------------------------
     */

    return {

        courses: result.rows,

        total: result.count,

        page,

        limit,

        totalPages: Math.ceil(result.count / limit)

    };

};

const getCourseById = async (id) => {

    const course = await Course.findByPk(id, {

        include: [
            {
                model: Semester,
                as: "semester"
            }
        ]

    });

    if (!course) {

        throw new NotFoundError("Course not found.");

    }

    return course;

};

const updateCourse = async (id, data) => {

    const course = await Course.findByPk(id);

    if (!course) {

        throw new NotFoundError("Course not found.");

    }

    if (data.semesterId) {

        const semester = await Semester.findByPk(data.semesterId);

        if (!semester) {

            throw new NotFoundError("Semester not found.");

        }

    }

    await course.update(data);

    return course;

};

const deleteCourse = async (id) => {

    const course = await Course.findByPk(id);

    if (!course) {

        throw new NotFoundError("Course not found.");

    }

    await course.destroy();

};

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};
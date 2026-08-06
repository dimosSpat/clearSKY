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
const getAllCourses = async (query) => {

    /**
     * --------------------------------------------------------
     * Read Query Parameters
     * --------------------------------------------------------
     *
     * If a parameter is missing, we use a default value.
     */

    const {

        search,

        semesterId,

        status,

        sort = "createdAt",

        order = "DESC",

        page = 1,

        limit = 10

    } = query;

    /**
     * --------------------------------------------------------
     * Build WHERE Clause
     * --------------------------------------------------------
     *
     * We'll dynamically add filters depending on
     * which query parameters the user provides.
     */

    const where = {};

    /**
     * Search by course name OR course code.
     */

    if (search) {

        where[Op.or] = [

            {
                name: {
                    [Op.like]: `%${search}%`
                }
            },

            {
                code: {
                    [Op.like]: `%${search}%`
                }
            }

        ];

    }

    /**
     * Filter by semester.
     */

    if (semesterId) {

        where.semesterId = semesterId;

    }

    /**
     * Filter by status.
     */

    if (status) {

        where.status = status;

    }

    /**
     * --------------------------------------------------------
     * Pagination
     * --------------------------------------------------------
     */

    const offset = (page - 1) * limit;

    /**
     * --------------------------------------------------------
     * Retrieve Courses
     * --------------------------------------------------------
     */

    const { rows, count } = await Course.findAndCountAll({

        where,

        include: [

            {
                model: Semester,
                as: "semester"
            }

        ],

        order: [

            [sort, order]

        ],

        limit: Number(limit),

        offset: Number(offset)

    });

    /**
     * Return both the data and useful pagination info.
     */

    return {

        totalCourses: count,

        currentPage: Number(page),

        totalPages: Math.ceil(count / limit),

        courses: rows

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
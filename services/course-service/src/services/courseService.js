/**
 * ============================================================
 * Course Service
 * ============================================================
 */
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

const getAllCourses = async () => {

    return await Course.findAll({

        include: [
            {
                model: Semester,
                as: "semester"
            }
        ],

        order: [["createdAt", "DESC"]]

    });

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
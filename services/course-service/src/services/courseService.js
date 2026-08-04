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

module.exports = {
    createCourse,
    getAllCourses
};
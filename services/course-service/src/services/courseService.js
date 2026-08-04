/**
 * ============================================================
 * Course Service
 * ============================================================
 */

const { Course, Semester } = require("../models");

const createCourse = async (data) => {

    // Verify semester exists
    const semester = await Semester.findByPk(data.semesterId);

    if (!semester) {

        throw new Error("SEMESTER_NOT_FOUND");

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
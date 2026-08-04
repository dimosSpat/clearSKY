/**
 * ============================================================
 * Model Associations
 * ============================================================
 */

const Semester = require("./Semester");
const Course = require("./Course");

/**
 * One Semester
 * has many Courses
 */
Semester.hasMany(Course, {
    foreignKey: "semesterId",
    as: "courses"
});

/**
 * One Course
 * belongs to one Semester
 */
Course.belongsTo(Semester, {
    foreignKey: "semesterId",
    as: "semester"
});

module.exports = {
    Semester,
    Course
};
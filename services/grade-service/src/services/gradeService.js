/**
 * ============================================================
 * Grade Service
 * ============================================================
 *
 * This file contains the business logic for grades.
 *
 * The controller should NOT directly communicate with
 * Sequelize. Instead:
 *
 *     Request
 *        ↓
 *     Route
 *        ↓
 *     Controller
 *        ↓
 *     Service
 *        ↓
 *     Model
 *        ↓
 *     Database
 *
 * This keeps our application organized and easier to maintain.
 */

//const { Op } = require("sequelize");


const courseClient = require("../clients/courseClient");
const authClient = require("../clients/authClient");
const Grade = require("../models/Grade");


/**
 * ============================================================
 * Create Grade
 * ============================================================
 *
 * Before creating a grade we verify:
 *
 * 1. The course exists
 * 2. The student exists
 *
 * Only after both checks succeed do we create the grade.
 */

const createGrade = async (data) => {

    /**
     * --------------------------------------------------------
     * Step 1: Verify Course
     * --------------------------------------------------------
     */

    console.log("Checking course:", data.courseId);

    const course = await courseClient.getCourseById(
        data.courseId
    );

    console.log("Course response:", course);


    /**
     * If the Course Service returned nothing,
     * the course doesn't exist.
     */

    if (!course) {

        throw new Error("COURSE_NOT_FOUND");

    }


    /**
     * --------------------------------------------------------
     * Step 2: Verify Student
     * --------------------------------------------------------
     */

    console.log("Checking student:", data.studentId);

    const user = await authClient.getUserById(
        data.studentId
    );

    console.log("Student response:", user);


    /**
     * If the Auth Service returned nothing,
     * the student doesn't exist.
     */

    if (!user) {

        throw new Error("STUDENT_NOT_FOUND");

    }


    /**
     * --------------------------------------------------------
     * Step 3: Create Grade
     * --------------------------------------------------------
     *
     * We only reach this point if both the course
     * and student exist.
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
 * ============================================================
 * Get All Grades
 * ============================================================
 *
 * Returns all grades.
 *
 * We also support:
 *
 *     studentId
 *     courseId
 *     pagination
 *     sorting
 *
 * Example:
 *
 * GET /api/grades
 *
 * GET /api/grades?studentId=1
 *
 * GET /api/grades?courseId=2
 *
 * GET /api/grades?page=1&limit=10
 */

const getAllGrades = async (options = {}) => {

    /**
     * --------------------------------------------------------
     * Extract query options
     * --------------------------------------------------------
     */

    const {

        studentId,

        courseId,

        page = 1,

        limit = 10,

        sort = "createdAt",

        order = "DESC"

    } = options;


    /**
     * --------------------------------------------------------
     * Build the WHERE condition
     * --------------------------------------------------------
     *
     * We start with an empty object.
     *
     * Then we add filters only when they were provided.
     */

    const where = {};


    /**
     * Filter by student.
     */

    if (studentId) {

        where.studentId = studentId;

    }


    /**
     * Filter by course.
     */

    if (courseId) {

        where.courseId = courseId;

    }


    /**
     * --------------------------------------------------------
     * Pagination
     * --------------------------------------------------------
     *
     * Example:
     *
     * page = 1
     * limit = 10
     *
     * offset = (1 - 1) * 10
     * offset = 0
     *
     * Page 2:
     *
     * offset = (2 - 1) * 10
     * offset = 10
     */

    const offset = (page - 1) * limit;


    /**
     * --------------------------------------------------------
     * Sorting
     * --------------------------------------------------------
     *
     * Only allow known database columns.
     *
     * This prevents somebody from passing an arbitrary
     * SQL expression through the query string.
     */

    const allowedSortFields = [

        "id",

        "value",

        "studentId",

        "courseId",

        "createdAt",

        "updatedAt"

    ];


    /**
     * If the requested sort field isn't allowed,
     * fall back to createdAt.
     */

    const sortField = allowedSortFields.includes(sort)

        ? sort

        : "createdAt";


    /**
     * Only allow ASC or DESC.
     */

    const sortOrder =

        order.toUpperCase() === "ASC"

            ? "ASC"

            : "DESC";


    /**
     * --------------------------------------------------------
     * Query Database
     * --------------------------------------------------------
     *
     * findAndCountAll gives us:
     *
     *     rows  → the actual grades
     *     count → total number of matching grades
     *
     * This is useful for pagination.
     */

    const result = await Grade.findAndCountAll({

        where,

        order: [

            [sortField, sortOrder]

        ],

        limit: Number(limit),

        offset: Number(offset)

    });


    /**
     * Return both the grades and pagination information.
     */

    return {

        grades: result.rows,

        total: result.count,

        page: Number(page),

        limit: Number(limit),

        totalPages: Math.ceil(

            result.count / Number(limit)

        )

    };

};


/**
 * ============================================================
 * Get Grade By ID
 * ============================================================
 *
 * Finds one grade using its primary key.
 */

const getGradeById = async (id) => {

    const grade = await Grade.findByPk(id);


    /**
     * If the grade doesn't exist, return null.
     *
     * The controller will decide what HTTP response
     * should be returned.
     */

    return grade;

};


/**
 * ============================================================
 * Update Grade
 * ============================================================
 *
 * Updates the value of an existing grade.
 *
 * We intentionally do NOT update studentId or courseId.
 *
 * This prevents accidentally moving a grade from one
 * student/course to another.
 */

const updateGrade = async (id, data) => {

    /**
     * Find the existing grade.
     */

    const grade = await Grade.findByPk(id);


    /**
     * Return null if it doesn't exist.
     */

    if (!grade) {

        return null;

    }


    /**
     * Update only the grade value.
     */

    grade.value = data.value;


    /**
     * Save the changes to MySQL.
     */

    await grade.save();


    /**
     * Return the updated grade.
     */

    return grade;

};


/**
 * ============================================================
 * Delete Grade
 * ============================================================
 *
 * Deletes a grade from the database.
 */

const deleteGrade = async (id) => {

    /**
     * Find the grade first.
     */

    const grade = await Grade.findByPk(id);


    /**
     * Return null if it doesn't exist.
     */

    if (!grade) {

        return null;

    }


    /**
     * Delete the record.
     */

    await grade.destroy();


    /**
     * Return the deleted grade.
     *
     * This isn't strictly necessary, but it can be useful
     * for the controller response.
     */

    return grade;

};


/**
 * ============================================================
 * Export Service Functions
 * ============================================================
 */

module.exports = {

    createGrade,

    getAllGrades,

    getGradeById,

    updateGrade,

    deleteGrade

};
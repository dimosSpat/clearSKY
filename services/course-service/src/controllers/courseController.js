const { validationResult } = require("express-validator");

const courseService = require("../services/courseService");

const createCourse = async (req, res) => {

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

        if (error.message === "SEMESTER_NOT_FOUND") {

            return res.status(404).json({

                success: false,

                message: "Semester not found."

            });

        }

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

const getAllCourses = async (req, res) => {

    try {

        const courses = await courseService.getAllCourses();

        return res.json({

            success: true,

            courses

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

module.exports = {
    createCourse,
    getAllCourses
};
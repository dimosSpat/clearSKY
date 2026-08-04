/**
 * ============================================================
 * Semester Controller
 * ============================================================
 */

const { validationResult } = require("express-validator");

const semesterService = require("../services/semesterService");

const createSemester = async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,
            errors: errors.array()

        });

    }

    try {

        const semester = await semesterService.createSemester(req.body);

        return res.status(201).json({

            success: true,

            semester

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

const getAllSemesters = async (req, res) => {

    try {

        const semesters = await semesterService.getAllSemesters();

        return res.json({

            success: true,

            semesters

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

/**
 * ============================================================
 * Get Semester By ID
 * ============================================================
 */
const getSemesterById = async (req, res) => {

    try {

        const semester = await semesterService.getSemesterById(req.params.id);

        if (!semester) {

            return res.status(404).json({

                success: false,

                message: "Semester not found."

            });

        }

        return res.json({

            success: true,

            semester

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

/**
 * ============================================================
 * Update Semester
 * ============================================================
 */
const updateSemester = async (req, res) => {

    try {

        const semester = await semesterService.updateSemester(

            req.params.id,

            req.body

        );

        if (!semester) {

            return res.status(404).json({

                success: false,

                message: "Semester not found."

            });

        }

        return res.json({

            success: true,

            semester

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

};

/**
 * ============================================================
 * Delete Semester
 * ============================================================
 */
const deleteSemester = async (req, res) => {

    try {

        const semester = await semesterService.deleteSemester(req.params.id);

        if (!semester) {

            return res.status(404).json({

                success: false,

                message: "Semester not found."

            });

        }

        return res.json({

            success: true,

            message: "Semester deleted successfully."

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
    createSemester,
    getAllSemesters,
    getSemesterById,
    updateSemester,
    deleteSemester
};
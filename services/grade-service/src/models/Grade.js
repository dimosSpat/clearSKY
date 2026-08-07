/**
 * ============================================================
 * Grade Model
 * ============================================================
 *
 * This Sequelize model represents a student's grade for a
 * particular course.
 *
 * The Grade Service owns this data.
 *
 * IMPORTANT:
 * ------------------------------------------------------------
 * studentId and courseId are IDs belonging to other services.
 *
 * We do NOT create Sequelize foreign keys to the Auth Service
 * or Course Service databases because each microservice owns
 * its own database.
 *
 * Later, the Grade Service will communicate with those services
 * through their APIs when we need to verify these IDs.
 */

const { DataTypes } = require("sequelize");

const sequelize = require("../config/database");

/**
 * ============================================================
 * Grade Definition
 * ============================================================
 */

const Grade = sequelize.define(

    "Grade",

    {

        /**
         * --------------------------------------------------------
         * ID
         * --------------------------------------------------------
         *
         * Automatically generated primary key.
         */
        id: {

            type: DataTypes.INTEGER,

            autoIncrement: true,

            primaryKey: true

        },

        /**
         * --------------------------------------------------------
         * Grade Value
         * --------------------------------------------------------
         *
         * The student's grade.
         *
         * clearSKY uses a 0-10 grading system.
         *
         * Examples:
         *
         * 8
         * 7.5
         * 10
         */
        value: {

            type: DataTypes.DECIMAL(4, 2),

            allowNull: false

        },

        /**
         * --------------------------------------------------------
         * Student ID
         * --------------------------------------------------------
         *
         * This identifies the student who received the grade.
         *
         * The actual user is owned by the Auth Service.
         */
        studentId: {

            type: DataTypes.INTEGER,

            allowNull: false

        },

        /**
         * --------------------------------------------------------
         * Course ID
         * --------------------------------------------------------
         *
         * This identifies the course for which the grade
         * was given.
         *
         * The actual course is owned by the Course Service.
         */
        courseId: {

            type: DataTypes.INTEGER,

            allowNull: false

        }

    },

    {

        /**
         * --------------------------------------------------------
         * Model Options
         * --------------------------------------------------------
         */

        tableName: "Grades",

        timestamps: true

    }

);

module.exports = Grade;
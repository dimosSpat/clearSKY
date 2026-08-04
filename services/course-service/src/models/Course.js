/**
 * ============================================================
 * Course Model
 * ============================================================
 *
 * Represents one university course.
 */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Course = sequelize.define(
    "Course",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        code: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        credits: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        status: {
            type: DataTypes.ENUM(
                "PLANNED",
                "IN_PROGRESS",
                "COMPLETED",
                "DROPPED"
            ),
            defaultValue: "PLANNED"
        }
    }
);

module.exports = Course;
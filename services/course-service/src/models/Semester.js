/**
 * ============================================================
 * Semester Model
 * ============================================================
 *
 * Represents an academic semester.
 *
 * Example:
 * Fall 2026
 * Spring 2027
 */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Semester = sequelize.define(
    "Semester",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        startDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },

        endDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        }
    }
);

module.exports = Semester;
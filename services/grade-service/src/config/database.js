/**
 * ============================================================
 * Grade Service Database Configuration
 * ============================================================
 *
 * This file creates the Sequelize connection to MySQL.
 *
 * The Grade Service has its own database:
 *
 *     clearsky_grades
 *
 * Other microservices should NOT directly access this database.
 */

const { Sequelize } = require("sequelize");

/**
 * Create the Sequelize instance.
 *
 * The values come from the .env file.
 */
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,

        port: process.env.DB_PORT,

        dialect: "mysql",

        logging: false
    }
);

module.exports = sequelize;
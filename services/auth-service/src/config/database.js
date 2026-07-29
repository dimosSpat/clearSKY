/**
 * ============================================================
 * Database Configuration
 * ============================================================
 *
 * This file creates the connection between our application
 * and the MySQL database using Sequelize.
 *
 * We create ONE Sequelize instance and export it so the
 * rest of the application can use the same connection.
 */

const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",

    logging: false,
  }
);

module.exports = sequelize;
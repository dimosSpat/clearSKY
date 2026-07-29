/**
 * ============================================================
 * Database Connection Test
 * ============================================================
 *
 * This file verifies that Sequelize can connect
 * to MySQL.
 */

const sequelize = require("./database");

const connectDatabase = async () => {
  try {
    await sequelize.authenticate();

    console.log("✅ Successfully connected to MySQL.");
  } catch (error) {
    console.error("❌ Database connection failed.");
    console.error(error.message);

    process.exit(1);
  }
};

module.exports = connectDatabase;
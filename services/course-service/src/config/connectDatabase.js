/**
 * ============================================================
 * Database Connection
 * ============================================================
 */

const sequelize = require("./database");

const connectDatabase = async () => {

    try {

        await sequelize.authenticate();

        console.log("✅ Course Service connected to MySQL.");

    } catch (error) {

        console.error("❌ Database connection failed.");

        console.error(error);

        process.exit(1);

    }

};

module.exports = connectDatabase;
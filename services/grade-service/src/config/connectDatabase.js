/**
 * ============================================================
 * Database Connection
 * ============================================================
 *
 * This function tests the connection between the
 * Grade Service and MySQL.
 */

const sequelize = require("./database");

const connectDatabase = async () => {

    try {

        /**
         * authenticate() checks whether Sequelize can
         * successfully connect to the database.
         */
        await sequelize.authenticate();

        console.log("✅ Grade Service connected to MySQL.");

    } catch (error) {

        console.error(
            "❌ Unable to connect to Grade Service database."
        );

        console.error(error);

        /**
         * Throw the error so the server does not continue
         * running when the database is unavailable.
         */
        throw error;

    }

};

module.exports = connectDatabase;
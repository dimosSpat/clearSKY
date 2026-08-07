/**
 * ============================================================
 * Grade Service Server
 * ============================================================
 *
 * This file starts the Grade Service.
 *
 * Startup process:
 *
 * 1. Load environment variables
 * 2. Connect to MySQL
 * 3. Start Express
 */

require("dotenv").config();

require("./models/Grade");

const app = require("./app");
const sequelize = require("./config/database");
const connectDatabase =
    require("./config/connectDatabase");

const PORT = process.env.PORT || 5003;

/**
 * ------------------------------------------------------------
 * Start Server
 * ------------------------------------------------------------
 */

const startServer = async () => {

    try {

        /**
         * Connect to MySQL first.
         */
        await connectDatabase();

        await sequelize.sync();


        /**
         * Only start Express after the database
         * connection succeeds.
         */
        app.listen(PORT, () => {

            console.log(
                `🚀 Grade Service running on port ${PORT}`
            );

        });

    } catch (error) {

        /**
         * If the database connection fails,
         * don't start the service.
         */
        console.error(
            "❌ Grade Service failed to start."
        );

        process.exit(1);

    }

};

startServer();
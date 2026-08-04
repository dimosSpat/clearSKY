/**
 * ============================================================
 * Course Service Server
 * ============================================================
 */

require("dotenv").config();

const sequelize = require("./config/database");
const connectDatabase = require("./config/connectDatabase");

require("./models");

const app = require("./app");

const PORT = process.env.PORT || 5002;

const startServer = async () => {

    await connectDatabase();

    await sequelize.sync();

    console.log("✅ Database synchronized.");

    app.listen(PORT, () => {

        console.log(`🚀 Course Service running on port ${PORT}`);

    });

};

startServer();
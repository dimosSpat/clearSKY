/**
 * ============================================================
 * Authentication Service
 * ============================================================
 */

const sequelize = require("./config/database");
require("./models/User");


require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./config/connectDatabase");

const PORT = process.env.PORT || 5001;

/**
 * Connect to the database first.
 * Only start the server if the database connection succeeds.
 */
const startServer = async () => {
  // Connect to MySQL
  await connectDatabase();

  // Create database tables if they don't exist
  await sequelize.sync();

  console.log("✅ Database synchronized.");

  app.listen(PORT, () => {
    console.log(`✅ Authentication Service running on port ${PORT}`);
  });
};

startServer();
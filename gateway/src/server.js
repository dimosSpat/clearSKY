/**
 * ============================================================
 * clearSKY API Gateway
 * ============================================================
 *
 * The gateway is the single entry point to all backend services.
 *
 * It imports the Express application and starts listening
 * for incoming HTTP requests.
 */

require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
});
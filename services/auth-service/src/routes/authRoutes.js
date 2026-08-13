/**
 * ============================================================
 * Authentication Routes
 * ============================================================
 */

const authorize = require("../middleware/authorizeMiddleware");
const authenticate = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();

const {
  register,
  login,
  getMe,
  adminDashboard,
  getUserById
} = require("../controllers/authController");

const {
  registerValidation,
  loginValidation,
} = require("../validators/authValidator");

/**
 * POST /api/auth/register
 */
router.post(
  "/register",
  registerValidation,
  register
);


router.post(
  "/login",
  loginValidation,
  login
);

/**
 * ============================================================
 * Get User By ID
 * ============================================================
 *
 * GET /api/auth/users/:id
 *
 * This endpoint is used by other microservices to verify
 * that a user exists.
 */

router.get(
    "/users/:id",
    getUserById
);

/**
 * GET /api/auth/me
 *
 * Protected route.
 */
router.get(
  "/me",
  authenticate,
  getMe
);

router.get(
    "/admin",
    authenticate,
    authorize("ADMIN"),
    adminDashboard
);

module.exports = router;
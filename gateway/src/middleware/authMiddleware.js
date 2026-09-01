/**
 * ============================================================
 * JWT Authentication Middleware
 * ============================================================
 *
 * This middleware protects routes that require authentication.
 *
 * The client must send a JWT in the Authorization header:
 *
 * Authorization: Bearer <token>
 *
 * The Gateway verifies the token before forwarding the
 * request to a microservice.
 */

const jwt = require("jsonwebtoken");

/**
 * ------------------------------------------------------------
 * Authentication Middleware
 * ------------------------------------------------------------
 */

const authenticate = (req, res, next) => {

    /**
     * Get the Authorization header.
     *
     * Example:
     *
     * Authorization: Bearer eyJhbGciOiJIUzI1Ni...
     */
    const authHeader = req.headers.authorization;

    /**
     * If there is no Authorization header,
     * the user is not authenticated.
     */
    if (!authHeader) {

        return res.status(401).json({
            success: false,
            message: "Authentication required."
        });

    }

    /**
     * The expected format is:
     *
     * Bearer TOKEN
     */
    const parts = authHeader.split(" ");

    /**
     * Make sure we actually received:
     *
     * ["Bearer", "TOKEN"]
     */
    if (parts.length !== 2 || parts[0] !== "Bearer") {

        return res.status(401).json({
            success: false,
            message: "Invalid authorization format."
        });

    }

    const token = parts[1];

    try {

        /**
         * Verify the JWT.
         *
         * If the token is:
         *
         * - expired
         * - modified
         * - signed with another secret
         *
         * jwt.verify() will throw an error.
         */
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        /**
         * Store the decoded user information
         * on the request.
         *
         * Other middleware/controllers can access:
         *
         * req.user.id
         * req.user.email
         * req.user.role
         */
        req.user = decoded;

        /**
         * Everything is valid.
         *
         * Continue to the next middleware.
         */
        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });

    }

};

module.exports = authenticate;
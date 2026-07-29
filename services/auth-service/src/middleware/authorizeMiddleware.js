/**
 * ============================================================
 * Authorization Middleware
 * ============================================================
 *
 * This middleware checks whether the authenticated
 * user has one of the required roles.
 *
 * Authentication answers:
 *      "Who are you?"
 *
 * Authorization answers:
 *      "Are you allowed to do this?"
 *
 * Usage:
 *
 * authorize("ADMIN")
 *
 * authorize("ADMIN", "INSTRUCTOR")
 *
 */

const authorize = (...allowedRoles) => {

    return (req, res, next) => {

        /**
         * req.user is added by authMiddleware.
         */
        if (!req.user) {

            return res.status(401).json({
                success: false,
                message: "Authentication required."
            });

        }

        /**
         * Check whether the user's role
         * exists inside the allowed roles.
         */
        if (!allowedRoles.includes(req.user.role)) {

            return res.status(403).json({
                success: false,
                message: "You do not have permission to perform this action."
            });

        }

        next();

    };

};

module.exports = authorize;
/**
 * ============================================================
 * Course Routes - API Gateway
 * ============================================================
 *
 * These routes forward course-related requests to the
 * Course Service.
 *
 * The frontend communicates with the API Gateway instead
 * of directly communicating with the Course Service.
 */

const { createProxyMiddleware } = require("http-proxy-middleware");

/**
 * ------------------------------------------------------------
 * Course Service Proxy
 * ------------------------------------------------------------
 *
 * Course Service runs on port 5002.
 */

module.exports = createProxyMiddleware({

    target: process.env.COURSE_SERVICE_URL,

    changeOrigin: true,

    /**
     * Keep the original path.
     *
     * Example:
     *
     * /api/courses
     *
     * becomes:
     *
     * http://localhost:5002/api/courses
     */
    pathRewrite: {
        "^/api/courses": "/api/courses"
    }

});
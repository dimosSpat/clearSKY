/**
 * ============================================================
 * Semester Routes - API Gateway
 * ============================================================
 *
 * Semesters are managed by the Course Service.
 *
 * Gateway:
 *
 *     /api/semesters
 *
 * forwards to:
 *
 *     Course Service :5002
 */

const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = createProxyMiddleware({

    /**
     * Course Service address.
     */
    target: process.env.COURSE_SERVICE_URL,

    /**
     * Change the Host header for the target service.
     */
    changeOrigin: true,

    /**
     * Express removes /api/semesters because this proxy is
     * mounted using:
     *
     * app.use("/api/semesters", semesterRoutes)
     *
     * Therefore we restore the complete path.
     *
     * This works for:
     *
     * GET    /api/semesters
     * GET    /api/semesters/1
     * POST   /api/semesters
     * PUT    /api/semesters/1
     * DELETE /api/semesters/1
     */
    pathRewrite: (path, req) => {

        /**
         * If the request is:
         *
         * /
         *
         * restore:
         *
         * /api/semesters
         */
        if (path === "/") {
            return "/api/semesters";
        }

        /**
         * If the request is:
         *
         * /1
         *
         * restore:
         *
         * /api/semesters/1
         */
        return `/api/semesters${path}`;
    }

});
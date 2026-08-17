/**
 * ============================================================
 * Grade Routes - API Gateway
 * ============================================================
 *
 * This proxy forwards requests from:
 *
 *     /api/grades
 *
 * to:
 *
 *     http://localhost:5003/api/grades
 */

const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = createProxyMiddleware({

    /**
     * Grade Service.
     */
    target: process.env.GRADE_SERVICE_URL,

    /**
     * Change the Host header to the target service.
     */
    changeOrigin: true,

    /**
     * Express removes /api/grades when the middleware is mounted
     * with app.use("/api/grades", ...).
     *
     * Therefore, the proxy sees "/".
     *
     * We explicitly restore the correct path.
     */
    pathRewrite: {
        "^/": "/api/grades"
    }

});
/**
 * ============================================================
 * Authentication Proxy
 * ============================================================
 *
 * This route forwards every request that starts with
 * /api/auth to the Authentication Service.
 */

const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = createProxyMiddleware({

  target: process.env.AUTH_SERVICE_URL,

  changeOrigin: true,

  /**
   * Forward:
   *
   * /api/auth/login
   *
   * to
   *
   * http://localhost:5001/api/auth/login
   */
});
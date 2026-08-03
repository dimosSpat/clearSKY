/**
 * ============================================================
 * Authentication Gateway Routes
 * ============================================================
 *
 * Instead of using a proxy library, we forward requests
 * manually using Axios.
 */

const express = require("express");
const axios = require("axios");

const router = express.Router();

/**
 * ------------------------------------------------------------
 * POST /api/auth/login
 * ------------------------------------------------------------
 */
router.post("/login", async (req, res) => {

    try {

        const response = await axios.post(

            `${process.env.AUTH_SERVICE_URL}/api/auth/login`,

            req.body,

            {
                headers: {
                    "Content-Type": "application/json"
                }
            }

        );

        return res.status(response.status).json(response.data);

    } catch (error) {

        console.error("Gateway Error:", error.response?.data || error.message);

        return res.status(error.response?.status || 500).json(

            error.response?.data || {

                success: false,

                message: "Gateway Error"

            }

        );

    }

});

/**
 * ------------------------------------------------------------
 * POST /api/auth/register
 * ------------------------------------------------------------
 */
router.post("/register", async (req, res) => {

    try {

        const response = await axios.post(

            `${process.env.AUTH_SERVICE_URL}/api/auth/register`,

            req.body

        );

        return res.status(response.status).json(response.data);

    } catch (error) {

        return res.status(error.response?.status || 500).json(

            error.response?.data || {

                success: false,

                message: "Gateway Error"

            }

        );

    }

});

/**
 * ------------------------------------------------------------
 * GET /api/auth/me
 * ------------------------------------------------------------
 */
router.get("/me", async (req, res) => {

    try {

        const response = await axios.get(

            `${process.env.AUTH_SERVICE_URL}/api/auth/me`,

            {
                headers: req.headers
            }

        );

        return res.status(response.status).json(response.data);

    } catch (error) {

        return res.status(error.response?.status || 500).json(

            error.response?.data || {

                success: false,

                message: "Gateway Error"

            }

        );

    }

});

module.exports = router;
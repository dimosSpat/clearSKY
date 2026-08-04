/**
 * ============================================================
 * Global Error Handler
 * ============================================================
 */

module.exports = (err, req, res, next) => {

    console.error(err);

    // Our custom errors
    if (err.isOperational) {

        return res.status(err.statusCode).json({

            success: false,

            message: err.message

        });

    }

    // Sequelize duplicate key
    if (err.name === "SequelizeUniqueConstraintError") {

        return res.status(409).json({

            success: false,

            message: "Resource already exists."

        });

    }

    // Sequelize validation
    if (err.name === "SequelizeValidationError") {

        return res.status(400).json({

            success: false,

            errors: err.errors.map(error => error.message)

        });

    }

    // Unknown error
    return res.status(500).json({

        success: false,

        message: "Internal Server Error"

    });

};
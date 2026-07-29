/**
 * ============================================================
 * Base Application Error
 * ============================================================
 *
 * Every custom error in the application extends this class.
 */

class AppError extends Error {

    constructor(message, statusCode) {

        super(message);

        this.statusCode = statusCode;

        this.name = this.constructor.name;

        // Capture a cleaner stack trace.
        Error.captureStackTrace(this, this.constructor);

    }

}

module.exports = AppError;
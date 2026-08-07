const { query } = require("express-validator");

const getCoursesValidation = [

    /**
     * Search by course name or code.
     *
     * Example:
     * ?search=program
     */
    query("search")
        .optional()
        .trim(),

    /**
     * Filter by semester.
     *
     * Example:
     * ?semesterId=1
     */
    query("semesterId")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Semester ID must be a positive integer."),

    /**
     * Filter by course status.
     */
    query("status")
        .optional()
        .isIn([
            "PLANNED",
            "IN_PROGRESS",
            "COMPLETED",
            "DROPPED"
        ])
        .withMessage("Invalid course status."),

    /**
     * Field used for sorting.
     */
    query("sort")
        .optional()
        .isIn([
            "name",
            "code",
            "credits",
            "status",
            "createdAt"
        ])
        .withMessage("Invalid sort field."),

    /**
     * Direction of sorting.
     */
    query("order")
        .optional()
        .isIn([
            "ASC",
            "DESC"
        ])
        .withMessage("Order must be ASC or DESC."),

    /**
     * Page number.
     *
     * Must be at least 1.
     */
    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page must be greater than 0."),

    /**
     * Number of results per page.
     *
     * We limit this to 100 so someone cannot request
     * thousands of records at once.
     */
    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("Limit must be between 1 and 100.")

];

module.exports = {
    getCoursesValidation
};
const { Semester } = require("../models");

const createSemester = async (data) => {
    return await Semester.create(data);
};

const getAllSemesters = async () => {
    return await Semester.findAll({
        order: [["startDate", "DESC"]]
    });
};

const getSemesterById = async (id) => {
    return await Semester.findByPk(id);
};

const updateSemester = async (id, data) => {
    const semester = await Semester.findByPk(id);

    if (!semester) {
        return null;
    }

    await semester.update(data);

    return semester;
};

const deleteSemester = async (id) => {
    const semester = await Semester.findByPk(id);

    if (!semester) {
        return null;
    }

    await semester.destroy();

    return semester;
};

module.exports = {
    createSemester,
    getAllSemesters,
    getSemesterById,
    updateSemester,
    deleteSemester
};
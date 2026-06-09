const {
  addDepartment,
  fetchDepartments,
} = require("../services/department.service");

const { departmentSchema } = require("../validators/department.validator");

const createDepartment = async (req, res) => {
  try {
    const { error } = departmentSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const { department_name } = req.body;

    const department = await addDepartment(department_name);

    res.status(201).json({
      success: true,
      data: department,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getDepartments = async (req, res) => {
  try {
    const departments = await fetchDepartments();

    res.status(200).json({
      success: true,
      data: departments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createDepartment,
  getDepartments,
};
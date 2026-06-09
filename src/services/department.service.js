const {
  createDepartment,
  getAllDepartments,
} = require("../repositories/department.repository");

const addDepartment = async (department_name) => {
  return await createDepartment(department_name);
};

const fetchDepartments = async () => {
  return await getAllDepartments();
};

module.exports = {
  addDepartment,
  fetchDepartments,
};
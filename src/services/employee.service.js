// services/employee.service.js
const {
  createEmployee,
  getAllEmployees, 
  updateEmployee,
  deleteEmployee,
  getEmployeeSummaryFromView // 1. SABSE UPAR: Yeh naya import add kiya hai
} = require("../repositories/employee.repository");

const addEmployee = async (user_id, department_id, designation, salary, joining_date) => {
  return await createEmployee(user_id, department_id, designation, salary, joining_date);
};

const fetchEmployees = async (filters) => {
  const { page, limit, sortBy, order, department, status, search } = filters;
  const offset = (page - 1) * limit;

  const employees = await getAllEmployees({
    limit,
    offset,
    sortBy,
    order,
    department,
    status,
    search
  });

  return { employees };
};

// 2. BEECH MEIN: Yeh naya chota function add kiya hai jo View ka data mangwayega [cite: 61]
const fetchEmployeeSummary = async () => {
  return await getEmployeeSummaryFromView();
};

const editEmployee = async (id, designation, salary, department_id) => {
  return await updateEmployee(id, designation, salary, department_id);
};

const removeEmployee = async (id) => {
  return await deleteEmployee(id);
};

module.exports = {
  addEmployee,
  fetchEmployees, 
  editEmployee,
  removeEmployee,
  fetchEmployeeSummary // 3. SABSE NICHE: Is naye function ko export kar diya hai
};
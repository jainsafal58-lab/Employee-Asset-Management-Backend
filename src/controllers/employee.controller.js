// controllers/employee.controller.js
const {
  addEmployee,
  fetchEmployees,
  editEmployee,
  removeEmployee,
  fetchEmployeeSummary // 1. YAHAN BADLAAV: Naya service function import kiya
} = require("../services/employee.service");

const { employeeSchema } = require("../validators/employee.validator");

// ─── GET ALL EMPLOYEES (PAGINATION, FILTERING, SORTING, SEARCH) ───
const getEmployees = async (req, res, next) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      sortBy = 'id', 
      order = 'ASC', 
      department, 
      status,
      search 
    } = req.query;

    const result = await fetchEmployees({
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sortBy,
      order,
      department,
      status,
      search 
    });

    res.status(200).json({ 
      success: true, 
      message: "Employees list fetched successfully",
      meta: {
        currentPage: parseInt(page, 10),
        limit: parseInt(limit, 10),
        count: result.employees.length
      },
      data: result.employees 
    });

  } catch (error) {
    next(error); 
  }
};

// ─── GET EMPLOYEE SUMMARY REPORT (FROM POSTGRESQL VIEW) ───
// 2. YAHAN BADLAAV: Yeh naya function banaya jo database view se data laayega
const getSummaryReport = async (req, res, next) => {
  try {
    const summary = await fetchEmployeeSummary();
    res.status(200).json({
      success: true,
      message: "Summary view report fetched successfully",
      data: summary
    });
  } catch (error) {
    next(error);
  }
};

// ─── CREATE EMPLOYEE ───
const createEmployee = async (req, res) => {
  try {
    const { error } = employeeSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details.message,
      });
    }

    const { user_id, department_id, designation, salary, joining_date } = req.body;

    const employee = await addEmployee(user_id, department_id, designation, salary, joining_date);

    res.status(201).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ─── UPDATE EMPLOYEE ───
const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { designation, salary, department_id } = req.body;

    const employee = await editEmployee(id, designation, salary, department_id);

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ─── DELETE EMPLOYEE ───
const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const employee = await removeEmployee(id);

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
  getSummaryReport // 3. YAHAN BADLAAV: Is naye function ko export kiya
};
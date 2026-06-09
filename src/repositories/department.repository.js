const pool = require("../config/db");

const createDepartment = async (department_name) => {
  const result = await pool.query(
    `INSERT INTO departments (department_name)
     VALUES ($1)
     RETURNING *`,
    [department_name]
  );

  return result.rows[0];
};

const getAllDepartments = async () => {
  const result = await pool.query(
    "SELECT * FROM departments ORDER BY id ASC"
  );

  return result.rows;
};

module.exports = {
  createDepartment,
  getAllDepartments,
};
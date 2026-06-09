// repositories/employee.repository.js
const pool = require("../config/db");

// ─── SYSTEM UTILS (AUDIT & NOTIFICATION LOGGERS) ───
const logToAuditTrail = async (table_name, action_type, record_id, old_data, new_data, performed_by) => {
  await pool.query(
    `INSERT INTO audit_logs (table_name, action_type, record_id, old_data, new_data, performed_by)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [table_name, action_type, record_id, old_data ? JSON.stringify(old_data) : null, new_data ? JSON.stringify(new_data) : null, performed_by]
  );
}; 

const sendNotification = async (user_id, title, message) => {
  await pool.query(
    `INSERT INTO notifications (user_id, title, message) VALUES ($1, $2, $3)`,
    [user_id, title, message]
  );
}; 


// ─── EMPLOYEE OPERATIONS ───

const createEmployee = async (user_id, department_id, designation, salary, joining_date) => {
  const result = await pool.query(
    `INSERT INTO employee_profiles (user_id, department_id, designation, salary, joining_date)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [user_id, department_id, designation, salary, joining_date]
  );

  const newEmployee = result.rows;

  // Event Driven: Notification insert karna [cite: 36, 38, 42]
  await sendNotification(user_id, "Asset & Profile Setup", "Laptop Assigned Successfully & Employee Profile Created."); 

  return newEmployee;
};

const getAllEmployees = async ({ limit, offset, sortBy, order, department, status, search }) => {
  let query = `
    SELECT ep.*, u.name, u.email, d.department_name
    FROM employee_profiles ep
    JOIN users u ON ep.user_id = u.id
    JOIN departments d ON ep.department_id = d.id
    WHERE 1=1
  `;
  const values = [];
  let valueIndex = 1;

  if (department) {
    query += ` AND ep.department_id = $${valueIndex}`;
    values.push(department);
    valueIndex++;
  }

  if (status) {
    query += ` AND ep.status = $${valueIndex}`;
    values.push(status);
    valueIndex++;
  }

  if (search) {
    query += ` AND (u.name ILIKE $${valueIndex} OR u.email ILIKE $${valueIndex} OR ep.designation ILIKE $${valueIndex})`;
    values.push(`%${search}%`);
    valueIndex++;
  }

  const allowedSortColumns = {
    id: 'ep.id',
    salary: 'ep.salary',
    designation: 'ep.designation',
    joining_date: 'ep.joining_date',
    name: 'u.name'
  };
  
  const safeSortBy = allowedSortColumns[sortBy] || 'ep.id';
  const safeOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
  query += ` ORDER BY ${safeSortBy} ${safeOrder}`;

  query += ` LIMIT $${valueIndex} OFFSET $${valueIndex + 1}`;
  values.push(limit, offset);

  const result = await pool.query(query, values);
  return result.rows;
};

const updateEmployee = async (id, designation, salary, department_id) => {
  // 1. Audit ke liye Pehle Old Data fetch karo [cite: 49]
  const oldDataResult = await pool.query(`SELECT * FROM employee_profiles WHERE id = $1`, [id]);
  const oldData = oldDataResult.rows;

  // 2. Data Update karo
  const result = await pool.query(
    `UPDATE employee_profiles
     SET designation = $1, salary = $2, department_id = $3
     WHERE id = $4 RETURNING *`,
    [designation, salary, department_id, id]
  );
  const newData = result.rows;

  // 3. Log both old and new states to Audit Trail (JSONB format) [cite: 46, 53, 54]
  if (oldData) {
    await logToAuditTrail('employee_profiles', 'UPDATE', id, oldData, newData, 1); // 1 assumed as admin id 
  }

  return newData;
};

const deleteEmployee = async (id) => {
  // 1. Delete karne se pehle data backup lo logging ke liye [cite: 49]
  const oldDataResult = await pool.query(`SELECT * FROM employee_profiles WHERE id = $1`, [id]);
  const oldData = oldDataResult.rows;

  // 2. Delete Operation execution
  const result = await pool.query(
    `DELETE FROM employee_profiles WHERE id = $1 RETURNING *`,
    [id]
  );

  // 3. Audit trail record creation 
  if (oldData) {
    await logToAuditTrail('employee_profiles', 'DELETE', id, oldData, null, 1); 
  }

  return result.rows;
};

    
// ─── FETCH FROM POSTGRESQL VIEW ───
const getEmployeeSummaryFromView = async () => {
  const result = await pool.query(`SELECT * FROM employee_summary`);
  return result.rows;
};

// module.exports mein isko add karna mat bhoolna:
module.exports = {
  // ... baaki functions
  createEmployee,
    getAllEmployees,
    updateEmployee,
    deleteEmployee,
  getEmployeeSummaryFromView
};
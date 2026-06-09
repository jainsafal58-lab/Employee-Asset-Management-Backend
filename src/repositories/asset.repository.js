// repositories/asset.repository.js
const pool = require("../config/db");

// 1. Naya Asset Assign/Create Karna
const createAsset = async (employee_id, asset_name, asset_type, serial_number, status) => {
  const result = await pool.query(
    `INSERT INTO assets (employee_id, asset_name, asset_type, serial_number, status)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [employee_id, asset_name, asset_type, serial_number, status || 'Assigned']
  );
  return result.rows;
};

// 2. Saare Assets ki List Nikalna (with Employee Name Details)
const getAllAssets = async () => {
  const result = await pool.query(
    `SELECT a.*, u.name AS employee_name 
     FROM assets a
     LEFT JOIN employee_profiles ep ON a.employee_id = ep.id
     LEFT JOIN users u ON ep.user_id = u.id`
  );
  return result.rows;
};

// 3. Asset ka Status ya Allocation Update Karna
const updateAsset = async (id, employee_id, asset_name, asset_type, status) => {
  const result = await pool.query(
    `UPDATE assets
     SET employee_id = $1, asset_name = $2, asset_type = $3, status = $4
     WHERE id = $5
     RETURNING *`,
    [employee_id, asset_name, asset_type, status, id]
  );
  return result.rows;
};

// 4. Asset Record Delete Karna
const deleteAsset = async (id) => {
  const result = await pool.query(
    `DELETE FROM assets WHERE id = $1 RETURNING *`,
    [id]
  );
  return result.rows;
};

module.exports = {
  createAsset,
  getAllAssets,
  updateAsset,
  deleteAsset,
};
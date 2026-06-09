// services/asset.service.js
const {
  createAsset,
  getAllAssets,
  updateAsset,
  deleteAsset,
} = require("../repositories/asset.repository");

const addAsset = async (employee_id, asset_name, asset_type, serial_number, status) => {
  return await createAsset(employee_id, asset_name, asset_type, serial_number, status);
};

const fetchAllAssets = async () => {
  return await getAllAssets();
};

const editAsset = async (id, employee_id, asset_name, asset_type, status) => {
  return await updateAsset(id, employee_id, asset_name, asset_type, status);
};

const removeAsset = async (id) => {
  return await deleteAsset(id);
};

module.exports = {
  addAsset,
  fetchAllAssets,
  editAsset,
  removeAsset,
};
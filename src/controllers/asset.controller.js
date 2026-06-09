// controllers/asset.controller.js
const {
  addAsset,
  fetchAllAssets,
  editAsset,
  removeAsset,
} = require("../services/asset.service");

// 1. CREATE ASSET
const createAssetController = async (req, res, next) => {
  try {
    const { employee_id, asset_name, asset_type, serial_number, status } = req.body;
    const asset = await addAsset(employee_id, asset_name, asset_type, serial_number, status);
    res.status(201).json({ success: true, data: asset });
  } catch (error) {
    next(error);
  }
};

// 2. GET ALL ASSETS
const getAssetsController = async (req, res, next) => {
  try {
    const assets = await fetchAllAssets();
    res.status(200).json({ success: true, data: assets });
  } catch (error) {
    next(error);
  }
};

// 3. UPDATE ASSET
const updateAssetController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { employee_id, asset_name, asset_type, status } = req.body;
    const asset = await editAsset(id, employee_id, asset_name, asset_type, status);
    res.status(200).json({ success: true, data: asset });
  } catch (error) {
    next(error);
  }
};

// 4. DELETE ASSET
const deleteAssetController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const asset = await removeAsset(id);
    res.status(200).json({ success: true, data: asset });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAssetController,
  getAssetsController,
  updateAssetController,
  deleteAssetController,
};
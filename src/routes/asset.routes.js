// routes/asset.routes.js
const express = require("express");
const router = express.Router();
const {
  createAssetController,
  getAssetsController,
  updateAssetController,
  deleteAssetController,
} = require("../controllers/asset.controller");

router.post("/", createAssetController);
router.get("/", getAssetsController);
router.put("/:id", updateAssetController);
router.delete("/:id", deleteAssetController);

module.exports = router;
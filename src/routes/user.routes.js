const express = require("express");
const verifyToken = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/profile", verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

module.exports = router;
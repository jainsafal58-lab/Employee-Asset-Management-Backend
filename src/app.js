const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const departmentRoutes = require("./routes/department.routes");
const employeeRoutes = require("./routes/employee.routes");
const assetRoutes = require("./routes/asset.routes");
// src/app.js - Line number 9 ko isse replace karo:
const errorHandler = require("./middleware/errorHandler");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/assets", assetRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running successfully",
  });
});

// ─── GLOBAL ERROR HANDLING MIDDLEWARE ───
app.use(errorHandler); // <-- 2. SABSE NICHE: Is line ko jod diya hai

module.exports = app;
// routes/employee.routes.js
const express = require("express");
const router = express.Router();

// Controller se saare functions import kiye (getSummaryReport ke saath)
const {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee,
  getSummaryReport // <-- Database view report controller
} = require("../controllers/employee.controller");

// ─── ROUTES CONFIGURATION ───

/**
 * ⚠️ CRITICAL ORDERING NOTE:
 * '/summary' route ko hamesha '/:id' wale dynamic routes se UPAR rakhna zaroori hai.
 * Agar ise niche rakhoge, toh Express "summary" ko ek dynamic ID (:id) samajh lega
 * aur galat controller call ho jayega jisse 400 ya 500 error aayegi.
 */
router.get("/summary", getSummaryReport); 

// Baaki standard CRUD routes
router.post("/", createEmployee);
router.get("/", getEmployees);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;
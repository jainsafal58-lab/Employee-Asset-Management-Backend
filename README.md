# Enterprise ERP-style Employee + Asset Management System (Backend)

A production-grade, highly optimized backend system built with Node.js, Express, and Serverless PostgreSQL (Neon).

## 🚀 Core Features Implemented

- **Employee Profiles Management:** Full CRUD operations built on top of a scalable Controller-Service-Repository architecture.
- **Advanced Query Layer:** Server-side Pagination, dynamic Filtering, multi-column Sorting, and case-insensitive Global Search using SQL `ILIKE`.
- **Asset Management Module:** Device allocation, tracking, and mapping linked directly with employee profiles.
- **Enterprise Logging & Security:** - **Audit Trail:** Automatic historical data tracking on `UPDATE` and `DELETE` actions using PostgreSQL `JSONB` format (captures old vs new states).
  - **Notification Engine:** Event-driven notification logging upon successful profile setups.
- **Database Optimization:** Implemented PostgreSQL Views (`employee_summary`) to eliminate redundant multi-table heavy JOINs for standard reporting.
- **Centralized Error Handling:** Global middleware wrapper (`/middleware/errorHandler.js`) to gracefully catch, log, and format error stacks without crashing the server.

## 🛠️ Tech Stack
- **Runtime:** Node.js (Express.js)
- **Database:** PostgreSQL (Hosted on Serverless Neon.tech)
- **Database Driver:** `pg` (Node-Postgres pool connections)

## 🛣️ API Endpoints Summary

### Employees
- `GET /api/employees` - Fetch all employees (Supports ?page, ?limit, ?sortBy, ?order, ?search)
- `GET /api/employees/summary` - Fetch consolidated report directly from DB View
- `POST /api/employees` - Create new profile
- `PUT /api/employees/:id` - Update profile & automatically generate Audit Log
- `DELETE /api/employees/:id` - Delete profile & backup data to Audit Log

### Assets
- `GET /api/assets` - List all inventory with allocation maps and employee details
- `POST /api/assets` - Allocate new asset to an employee
- `PUT /api/assets/:id` - Modify asset status (e.g., Under Repair, Available)
- `DELETE /api/assets/:id` - De-allocate/Remove asset record

### System Health
- `GET /health` - Server uptime and health check
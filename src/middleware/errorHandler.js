// middlewares/errorHandler.js

const errorHandler = (err, req, res, next) => {
  // Console par error stack print hoga debugging ke liye
  console.error("❌ SYSTEM ERROR LOGGED:", err.stack);

  // Agar custom status code hai toh wo, nahi toh default 500 Internal Server Error
  const statusCode = err.statusCode || 500;
  
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    // Enterprise evaluation ke liye error details sirf development mode mein dikhane ka standard rule:
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = errorHandler;
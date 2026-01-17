// Global hata yakalama middleware'i
module.exports = (err, req, res, next) => {
  // Only log full error if it's NOT a connection error
  if (err.code !== 'ECONNREFUSED' && err.code !== 'ETIMEDOUT') {
      console.error('Error:', err);
  } else {
      // Just a one-liner for connection errors
      // console.warn(`Global Error Handler: ${err.code} - ${err.message}`);
  }

  const status = err.status || 500;
  let message = err.message || 'Internal Server Error';
  if (err.code === 'ECONNREFUSED') message = 'Database connection refused. Please start MySQL and check .env.';
  if (err.code === 'ETIMEDOUT') message = 'Database connection timeout. Ensure MySQL is running on the configured host/port and firewall allows connections.';
  res.status(status).json({ success: false, message, code: err.code || null });
};

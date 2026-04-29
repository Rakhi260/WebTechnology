// Custom Middleware Example
function customLogger(req, res, next) {
  console.log(`Request URL: ${req.url}`);
  next();
}

module.exports = customLogger;

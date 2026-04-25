const authService = require('../services/auth.service');

function register(req, res) {
  const result = authService.registerUser(req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function login(req, res) {
  const result = authService.loginUser(req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

module.exports = {
  register,
  login,
};
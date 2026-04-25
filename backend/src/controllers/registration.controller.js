const registrationService = require('../services/registration.service');

function getAll(req, res) {
  const result = registrationService.getAllRegistrations();

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function getById(req, res) {
  const result = registrationService.getRegistrationById(req.params.id);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function create(req, res) {
  const result = registrationService.createRegistration(req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function updateStatus(req, res) {
  const result = registrationService.updateRegistrationStatus(req.params.id, req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

module.exports = {
  getAll,
  getById,
  create,
  updateStatus,
};
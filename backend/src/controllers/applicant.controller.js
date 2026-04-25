const applicantService = require('../services/applicant.service');

function getAll(req, res) {
  const result = applicantService.getAllApplicants();

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function getById(req, res) {
  const result = applicantService.getApplicantById(req.params.id);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function create(req, res) {
  const result = applicantService.createApplicant(req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function update(req, res) {
  const result = applicantService.updateApplicant(req.params.id, req.body);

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
  update,
};
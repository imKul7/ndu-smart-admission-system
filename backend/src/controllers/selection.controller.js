const selectionService = require('../services/selection.service');

function getAll(req, res) {
  const result = selectionService.getAllSelections();

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function getByApplicantId(req, res) {
  const result = selectionService.getSelectionsByApplicantId(req.params.applicantId);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function create(req, res) {
  const result = selectionService.createSelection(req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function updateStatus(req, res) {
  const result = selectionService.updateSelectionStatus(req.params.id, req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

module.exports = {
  getAll,
  getByApplicantId,
  create,
  updateStatus,
};
const documentService = require('../services/document.service');

function getAll(req, res) {
  const result = documentService.getAllDocuments();

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function getByApplicantId(req, res) {
  const result = documentService.getDocumentsByApplicantId(req.params.applicantId);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function create(req, res) {
  const result = documentService.createDocument(req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function updateStatus(req, res) {
  const result = documentService.updateDocumentStatus(req.params.id, req.body);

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
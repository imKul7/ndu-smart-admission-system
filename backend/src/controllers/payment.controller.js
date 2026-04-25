const paymentService = require('../services/payment.service');

function getAll(req, res) {
  const result = paymentService.getAllPayments();

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function getByApplicantId(req, res) {
  const result = paymentService.getPaymentsByApplicantId(req.params.applicantId);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function create(req, res) {
  const result = paymentService.createPayment(req.body);

  return res.status(result.statusCode).json({
    success: result.success,
    message: result.message,
    data: result.data,
  });
}

function updateStatus(req, res) {
  const result = paymentService.updatePaymentStatus(req.params.id, req.body);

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
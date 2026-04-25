const express = require('express');
const paymentController = require('../controllers/payment.controller');

const router = express.Router();

router.get('/', paymentController.getAll);
router.get('/applicant/:applicantId', paymentController.getByApplicantId);
router.post('/', paymentController.create);
router.put('/:id/status', paymentController.updateStatus);

module.exports = router;
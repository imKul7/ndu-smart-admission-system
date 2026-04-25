const express = require('express');
const documentController = require('../controllers/document.controller');

const router = express.Router();

router.get('/', documentController.getAll);
router.get('/applicant/:applicantId', documentController.getByApplicantId);
router.post('/', documentController.create);
router.put('/:id/status', documentController.updateStatus);

module.exports = router;
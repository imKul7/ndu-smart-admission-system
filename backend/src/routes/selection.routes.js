const express = require('express');
const selectionController = require('../controllers/selection.controller');

const router = express.Router();

router.get('/', selectionController.getAll);
router.get('/applicant/:applicantId', selectionController.getByApplicantId);
router.post('/', selectionController.create);
router.put('/:id/status', selectionController.updateStatus);

module.exports = router;
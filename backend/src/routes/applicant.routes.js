const express = require('express');
const applicantController = require('../controllers/applicant.controller');

const router = express.Router();

router.get('/', applicantController.getAll);
router.get('/:id', applicantController.getById);
router.post('/', applicantController.create);
router.put('/:id', applicantController.update);

module.exports = router;
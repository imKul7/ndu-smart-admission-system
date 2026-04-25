const express = require('express');
const registrationController = require('../controllers/registration.controller');

const router = express.Router();

router.get('/', registrationController.getAll);
router.get('/:id', registrationController.getById);
router.post('/', registrationController.create);
router.put('/:id/status', registrationController.updateStatus);

module.exports = router;
const express = require('express');
const router = express.Router();

const {contactController} = require('../controllers/contact')
router.post('/submit-contact-form', contactController);

module.exports = router;

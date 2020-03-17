const express = require('express');
const router = express.Router();

const tagController = require('../controllers/tagController');
const authController = require('../controllers/authController');

router.post('/create', authController.verifyToken, tagController.createTag);

module.exports = router;
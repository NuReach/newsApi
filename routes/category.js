const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const authController = require('../controllers/authController');

router.get('/', authController.verifyToken, categoryController.getAllCategory);

module.exports = router;
const express = require('express');
const router = express.Router();

const firebaseController = require('../controllers/firebaseController');

router.post('/new-article', firebaseController.sendToTopic);

module.exports = router;

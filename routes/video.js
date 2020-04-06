const express = require('express');
const router = express.Router();

const videoController = require('../controllers/videoController');
const authController = require('../controllers/authController');

router.get(
    '/',
    authController.verifyToken,
    videoController.getVideoSortByDate
);

module.exports = router;
const express = require('express');
const router = express.Router();

const authController = require("../controllers/authController");
const adsController = require('../controllers/adsController');

router.get("/random", authController.verifyToken, adsController.getAds);

module.exports = router;
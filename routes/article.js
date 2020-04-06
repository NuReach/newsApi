const express = require('express');
const router = express.Router();

const articleController = require('../controllers/articleController');
const authController = require('../controllers/authController');

router.get(
  '/search',
  authController.verifyToken,
  articleController.getArticlesByKeywords
);
router.get(
  '/:id',
  authController.verifyToken,
  articleController.getArticleById
);
router.get(
  '/',
  authController.verifyToken,
  articleController.getArticleByCategory
);

module.exports = router;

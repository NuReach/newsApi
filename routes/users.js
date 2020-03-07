var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function (req, res, next) {
  console.log("===> I'm here...");
  res.success();
});

module.exports = router;
var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.success('welcome dude!');
});

module.exports = router;

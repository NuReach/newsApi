const env = require('dotenv').config();
const path = require("path");
const routePath = path.resolve("./routes");
const fs = require("fs");
const db = require("./core/mongo")();
const app = require("./core/express")(db);
const createError = require('http-errors');
const routes = fs.readdirSync(routePath);

for (const route of routes) {
  if (route !== "index.js") {
    const fileName = route.replace(".js", "");
    const router = require(path.resolve(routePath, fileName));
    app.use(`/api/${fileName}`, router);
  }
}

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
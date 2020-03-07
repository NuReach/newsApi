const path = require('path');
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const corsOptions = require("../configs/corsOptions");
const express = require("express");
const helmet = require("helmet");
const crossdomain = require("helmet-crossdomain");
const morgan = require('morgan');
const session = require("express-session");

function initLogger(app) {
    app.use(morgan('dev'));
}

function initHelmetHeaders(app) {
    app.use(helmet.xssFilter());
    app.use(helmet.noSniff());
    app.use(helmet.frameguard());
    app.use(helmet.ieNoOpen());
    app.use(crossdomain());
    app.use(helmet.hidePoweredBy());
};

function initCORS(app) {
    app.use(cors(corsOptions));
    app.use(express.json());
    app.use(express.urlencoded({
        extended: false
    }));
    app.use(bodyParser.json({
        limit: '48mb'
    }));
    app.use(bodyParser.urlencoded({
        extended: false,
        limit: '48mb'
    }));
    app.use(cookieParser());
    app.use(express.static(path.join(__dirname, 'public')));
};

function initResponse(app) {
    app.use(function (req, res, next) {
        res.success = function (message, data, options) {
            res.status(200);
            res.json({
                flag: 1,
                message: message || "success",
                data: data,
                options: options || {}
            });
        };
        res.fail = function (data, message, errorCode) {
            res.status(errorCode || 500);
            return res.json({
                flag: 0,
                message: message || "fail",
                data: data
            });
        };
        res.error = function (data, message, errorCode) {
            res.status(errorCode || 400);
            return res.json({
                message: message || "error",
                data: data
            });
        };

        if (req.method == "GET") {
            req.query.limit = req.query.limit ? parseInt(req.query.limit) : 20;
            req.query.offset = req.query.offset ? parseInt(req.query.offset) : 0;
        }

        req.host = req.headers["host"] || req.connection.remoteAddress || req.socket.remoteAddress || req.connection.socket.remoteAddress;
        req.device_name = req.headers["user-agent"];

        next();
    });
};

module.exports = function () {
    const app = express();

    initLogger(app);
    initCORS(app);
    initHelmetHeaders(app);
    initResponse(app);
    return app;
};
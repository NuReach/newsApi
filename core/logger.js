const winston = require('winston');

// const levels = {
//     error: 0,
//     warn: 1,
//     info: 2,
//     verbose: 3,
//     debug: 4,
//     silly: 5
// };

const logger = winston.createLogger({
    transports: [
        new winston.transports.Console(),
    ]
});

module.exports = logger;

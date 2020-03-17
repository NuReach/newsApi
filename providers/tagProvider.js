const TagModel = require('../models/Tag');

exports.create = (request) => {
    return TagModel.create({
        title: request.title
    });
};
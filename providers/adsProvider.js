const AdsModel = require('../models/Ads');
const {
    ObjectId
} = require('mongodb');

exports.getById = (id) => {
    return AdsModel.findOne({
        _id: new ObjectId(id)
    });
};

exports.getAll = () => {
    return AdsModel.find({});
};
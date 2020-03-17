const UserModel = require("../models/MoibleUser");
const {
    ObjectId
} = require('mongodb');

exports.create = (request) => {
    return UserModel.create({
        profile_id: request.profile_id,
        username: request.username,
        password: request.password
    });
};

exports.findByUserName = (username) => {
    return UserModel.findOne({
        username: username
    })
};

exports.findByUserId = (id) => {
    return UserModel.findOne({
        _id: new ObjectId(id)
    })
};
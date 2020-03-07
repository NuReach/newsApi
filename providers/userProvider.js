const UserModel = require("../models/User");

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
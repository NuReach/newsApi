const ProfileModel = require("../models/Profile");

exports.create = (request) => {
    return ProfileModel.create({
        first_name: request.first_name,
        last_name: request.last_name,
        email: request.email,
        mobile: request.mobile
    });
};
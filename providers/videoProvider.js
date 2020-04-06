const VideoModel = require('../models/Videos');

exports.getAll = () => {
    return VideoModel.find().sort({
        created_at: 'desc'
    });
};
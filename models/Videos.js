const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VideoSchema = new Schema({
    link: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: 1
    }
}, {
    collection: 'Videos'
}, {
    timestamps: true
});

module.exports = mongoose.model('Videos', VideoSchema);
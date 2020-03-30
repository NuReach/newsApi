const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AdsSchema = new Schema({
    imgage_url: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    link: {
        type: String,
        required: true
    },
    order: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: 1
    }
}, {
    collection: 'Ads'
}, {
    timestamps: true
});

module.exports = mongoose.model('Ads', AdsSchema);
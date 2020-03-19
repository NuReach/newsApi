const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const MobileUserSchema = new Schema({
    profile_id: {
        type: Schema.ObjectId,
        ref: "User"
    },
    username: {
        type: String,
        required: false,
        uppercase: true
    },
    password: {
        type: String,
        required: false
    },
    authtoken: {
        type: String
    }
}, {
    collection: 'MobileUsers'
}, {
    timestamps: true
});

const mobileUserModel = mongoose.model('MobileUsers', MobileUserSchema);

module.exports = mobileUserModel;
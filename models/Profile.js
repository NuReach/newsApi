const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ProfileSchema = new Schema({
    first_name: {
        type: String,
        required: false,
        uppercase: true
    },
    last_name: {
        type: String,
        required: false,
        uppercase: true
    },
    email: {
        type: String,
        required: [true, "email is required "],
        unique: true,
        uniqueCaseInsensitive: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,6})+$/, "invalid email format"]
    },
    mobile_number: {
        country_code: {
            type: String
        },
        number: {
            type: Number
        }
    }
}, {
    collation: 'Profiles'
}, {
    timestamps: true
});

module.exports = mongoose.model('Profiles', ProfileSchema);
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: true
    },
    age: {
        type: Number,
        required: true,
        unique: true
    },
    add: {
        type: String,
        required: true,
        unique: true
    }
});

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;

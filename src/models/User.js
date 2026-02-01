const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: { // Intentionally not unique for Bug 4
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: 'dev', // admin or dev
        enum: ['dev', 'admin']
    }
});

module.exports = mongoose.model('User', UserSchema);

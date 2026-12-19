
const mongoose = require('mongoose');

const StaffSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    age: {
        type: Number,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department',
        required: false
    }
});

module.exports =
    mongoose.models.Staff ||
    mongoose.model('Staff', StaffSchema);

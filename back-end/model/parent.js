
const mongoose = require('mongoose');

const ParentSchema = new mongoose.Schema({

    age: {
        type: Number,
        required: true
    },

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    }

});

module.exports = mongoose.models.Parent || mongoose.model('Parent', ParentSchema);

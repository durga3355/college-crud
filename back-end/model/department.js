const mongoose = require('mongoose');
const DepartmentSchema = new mongoose.Schema({
    departmentName: {
        type: String,
        required: true
    },
    departmentCode: {
        type: String,
        required: true
    },
    hod: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Staff',
        required: false
    }
});
module.exports = mongoose.models.Department || mongoose.model('Department', DepartmentSchema);

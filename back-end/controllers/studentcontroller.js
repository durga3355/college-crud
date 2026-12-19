
const Student = require('../model/student');

// POST - Add Student
exports.addStudent = async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json({
            message: "Student Added Successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET - View Students
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Student Details",
            students
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE - Delete Student
exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

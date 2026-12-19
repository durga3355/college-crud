
const Department = require('../model/department');

const addDepartment = async (req, res) => {
    try {
        const department = new Department(req.body);
        await department.save();
        res.status(201).json({
            message: "Department Added Successfully",
            department
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getDepartments = async (req, res) => {
    try {
        const departments = await Department.find();
        res.json(departments);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndUpdate(
            req.params.id, req.body, { new: true, runValidators: true }
        );
        if (!department) return res.status(404).json({ message: "Department Not Found" });
        res.json(department);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteDepartment = async (req, res) => {
    try {
        const department = await Department.findByIdAndDelete(req.params.id);
        if (!department) return res.status(404).json({ message: "Department Not Found" });
        res.json({ message: "Department Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addDepartment,
    getDepartments,
    updateDepartment,
    deleteDepartment
};

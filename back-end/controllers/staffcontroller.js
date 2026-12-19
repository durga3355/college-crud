
const Staff = require('../model/staff');

const addStaff = async (req, res) => {
    try {
        const staff = new Staff(req.body);
        await staff.save();
        res.status(201).json({ message: "Staff Added Successfully", staff });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getStaff = async (req, res) => {
    try {
        const staff = await Staff.find();
        res.json(staff);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndUpdate(
            req.params.id, req.body, { new: true, runValidators: true }
        );
        if (!staff) return res.status(404).json({ message: "Staff Not Found" });
        res.json(staff);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteStaff = async (req, res) => {
    try {
        const staff = await Staff.findByIdAndDelete(req.params.id);
        if (!staff) return res.status(404).json({ message: "Staff Not Found" });
        res.json({ message: "Staff Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addStaff,
    getStaff,
    updateStaff,
    deleteStaff
};

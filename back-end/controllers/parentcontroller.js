
const Parent = require('../model/parent');

const addParent = async (req, res) => {
    try {
        const parent = new Parent(req.body);
        await parent.save();

        res.status(201).json({
            message: "Parent Added Successfully",
            parent
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getParents = async (req, res) => {
    try {
        const parents = await Parent.find().populate('student');
        res.status(200).json(parents);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateParent = async (req, res) => {
    try {
        const parent = await Parent.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!parent) {
            return res.status(404).json({ message: "Parent Not Found" });
        }

        res.json(parent);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteParent = async (req, res) => {
    try {
        const parent = await Parent.findByIdAndDelete(req.params.id);

        if (!parent) {
            return res.status(404).json({ message: "Parent Not Found" });
        }

        res.json({ message: "Parent Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addParent,
    getParents,
    updateParent,
    deleteParent
};

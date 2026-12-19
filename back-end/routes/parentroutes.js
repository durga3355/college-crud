
const express = require('express');
const router = express.Router();

const {
    addParent,
    getParents,
    updateParent,
    deleteParent
} = require('../controllers/parentController');

router.post('/', addParent);
router.get('/', getParents);
router.put('/:id', updateParent);
router.delete('/:id', deleteParent);

module.exports = router;

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const auth = require('../middleware/authMiddleware');

// @route   POST api/tasks
// @desc    Create a task
// @access  Private
router.post('/', auth, taskController.createTask);

// @route   GET api/tasks
// @desc    Get all tasks for user
// @access  Private
router.get('/', auth, taskController.getTasks);

// @route   DELETE api/tasks/:id
// @desc    Delete task
// @access  Private (Should be Admin only, but logic is buggy)
router.delete('/:id', auth, taskController.deleteTask);

module.exports = router;

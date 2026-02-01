const Task = require('../models/Task');

exports.createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        const newTask = new Task({
            title,
            description,
            assignedUser: req.user.id
        });
        const task = await newTask.save();
        res.json(task);
    } catch (e) {
        // BUG 5: Errors are swallowed
        res.status(500).send('Error');
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ assignedUser: req.user.id });
        res.json(tasks);
    } catch (e) {
        // BUG 5
        res.status(500).send('Error');
    }
};

exports.deleteTask = async (req, res) => {
    try {
        // BUG 3: Any logged-in user can delete tasks (no role check)
        // Should check if req.user.role === 'admin'

        let task = await Task.findById(req.params.id);

        if (!task) return res.status(404).json({ msg: 'Task not found' });

        await Task.findByIdAndRemove(req.params.id);

        res.json({ msg: 'Task removed' });
    } catch (e) {
        // BUG 5
        res.status(500).send('Error');
    }
};

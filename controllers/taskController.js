const Task = require("../models/Task");


// CREATE TASK
const createTask = async (req, res) => {

    try {

        const {
            title,
            description,
            priority,
            dueDate,
        } = req.body;

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            user: req.user.id,
        });

        res.status(201).json(task);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};


// GET ALL TASKS
const getTasks = async (req, res) => {

    try {

        const tasks = await Task.find({
            user: req.user.id,
        }).sort({
            createdAt: -1,
        });


        res.status(200).json(tasks);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};


// UPDATE TASK STATUS
const updateTask = async (req, res) => {

  try {

    const task =
      await Task.findById(req.params.id);

    if (!task) {

      return res.status(404).json({
        message: "Task not found",
      });
    }

    task.title =
      req.body.title || task.title;

    task.description =
      req.body.description ||
      task.description;

    task.priority =
      req.body.priority ||
      task.priority;

    task.dueDate =
      req.body.dueDate ||
      task.dueDate;

    // TOGGLE COMPLETE
    if (
      req.body.toggleComplete
    ) {
      task.completed =
        !task.completed;
    }

    const updatedTask =
      await task.save();

    res.json(updatedTask);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE TASK
const deleteTask = async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        await task.deleteOne();

        res.status(200).json({
            message: "Task deleted",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};


module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
};
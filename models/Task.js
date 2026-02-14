const mongoose = require("mongoose");

const ToDoListSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // ✅ lowercase
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
});

const Task = mongoose.model("Task", ToDoListSchema);

module.exports = Task;


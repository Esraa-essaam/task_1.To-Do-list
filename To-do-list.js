// require dotenv
require("dotenv").config();

// require express
const express = require("express");

// create server app
const app = express();

// read JSON
app.use(express.json());

// require mongoose
const mongoose = require("mongoose");

// require Task model
const Task = require("./models/Task");

// Connect to MongoDB
async function dbConnection() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/firstApp");
    console.log("DB connected successfully");
  } catch (error) {
    console.error(error);
  }
}

dbConnection();

const port = process.env.PORT || 3000;

// CREATE TASK
app.post("/api/tasks", async (req, res) => {
  try {
    const task = await Task.create(req.body);

    res.json({
      success: true,
      msg: "Task created successfully",
      data: task,
    });
  } catch (error) {
    res.json({
      success: false,
      error: error.message,
    });
  }
});

// GET ALL TASKS
app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await Task.find(); 
    res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    res.json({
      success: false,
      error: error.message,
    });
  }
});

// Run server
app.listen(port, () => {
  console.log(`Server running at port ${port}`);
});

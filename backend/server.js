const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Path to store tasks
const tasksFilePath = path.join(__dirname, "data", "tasks.json");

// Utility functions
const readTasks = () => {
  if (!fs.existsSync(tasksFilePath)) return [];
  return JSON.parse(fs.readFileSync(tasksFilePath));
};

const writeTasks = (tasks) => {
  fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2));
};

// Routes
app.get("/api/tasks", (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
});

app.get("/api/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const task = tasks.find(t => t.id === req.params.id);
  if (task) res.json(task);
  else res.status(404).json({ message: "Task not found" });
});

app.post("/api/tasks", (req, res) => {
  const { title, description, dueDate, priority } = req.body;
  const tasks = readTasks();
  const newTask = { id: uuidv4(), title, description, dueDate, priority, completed: false };
  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

app.put("/api/tasks/:id", (req, res) => {
  const { title, description, dueDate, priority, completed } = req.body;
  const tasks = readTasks();
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Task not found" });
  tasks[index] = { ...tasks[index], title, description, dueDate, priority, completed };
  writeTasks(tasks);
  res.json(tasks[index]);
});

app.delete("/api/tasks/:id", (req, res) => {
  let tasks = readTasks();
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Task not found" });
  const deleted = tasks.splice(index, 1);
  writeTasks(tasks);
  res.json(deleted[0]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

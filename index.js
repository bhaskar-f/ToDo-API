const express = require("express");
const fs = require("fs");
const app = express();
const port = 8000;

const users = require("./users.json");
const tasks = require("./tasks.json");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//For getting all Users
app.get("/users", (req, res) => {
  return res.json(users);
});

//for creating new user
app.post("/users", (req, res) => {
  const { name } = req.body;
  users.push({ id: users.length + 1, name });
  fs.writeFile("./users.json", JSON.stringify(users), (err, data) => {
    return res.json({ status: "Success", id: users.length });
  });
});

//For getting all tasks
app.get("/tasks", (req, res) => {
  return res.json(tasks);
});

//for creating new user
app.post("/tasks", (req, res) => {
  const { userId, title, completed } = req.body;
  tasks.userId;
  tasks.push({
    id: tasks.length + 1,
    userId,
    title,
    completed: completed || false,
  });
  fs.writeFile("./tasks.json", JSON.stringify(tasks), (err, data) => {
    return res.json({ status: "Success", id: tasks.length });
  });
});

//For Getting specific task for a user
app.get("/users/:id/tasks", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.filter((task) => Number(task.userId) === id);
  res.json(task);
});

//Update the task
app.patch("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const body = req.body;

  const task = tasks.find((task) => task.id === id);

  Object.keys(body).forEach((key) => {
    if (key in task) {
      task[key] = body[key];
    }
  });

  fs.writeFile("./tasks.json", JSON.stringify(tasks), (err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to save tasks" });
    }
    res.json(task); // or res.json(tasks);
  });
});

//Delete tasks
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.filter((task) => task.id !== id);
  const taskToDelete = tasks.filter((task) => task.id === id);
  fs.writeFile("./tasks.json", JSON.stringify(task), (err) => {
    if (err) {
      return res.status(500).json({ error: "Failed to delete tasks" });
    }
    res.json(taskToDelete); // or res.json(tasks);
  });
});

app.listen(port, () => {
  console.log("Server started on the port:", port);
});

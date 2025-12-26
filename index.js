const express = require("express");
const app = express();

app.use(express.json());

// Task array (database o‘rnida)
let tasks = [];
let nextId = 1;

//POST /tasks — Yangi task qo‘shish
app.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;

  const newTask = {
    id: nextId++,
    title,
    description,
    status
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

//GET /tasks — Barcha tasklarni olish
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

//GET /tasks/:id — Bitta taskni olish
app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task topilmadi" });
  }

  res.json(task);
});

//PUT /tasks/:id — Taskni yangilash
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task topilmadi" });
  }

  const { title, description, status } = req.body;

  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.status = status ?? task.status;

  res.json(task);
});

//DELETE /tasks/:id — Taskni o‘chirish
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Task topilmadi" });
  }

  const deletedTask = tasks.splice(index, 1);
  res.json(deletedTask[0]);
});

//Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server ishlayapti: http://localhost:${PORT}`);
});

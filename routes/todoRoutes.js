import express from "express";
import Todo from "../models/todoModel.js";

const router = express.Router();

// @route   GET /api/todos
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// @route   POST /api/todos
router.post("/", async (req, res) => {
  const { title } = req.body;
  const todo = await Todo.create({ title });
  res.status(201).json(todo);
});

// @route   PUT /api/todos/:id
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const todo = await Todo.findByIdAndUpdate(id, req.body, { new: true });
  res.json(todo);
});

// @route   DELETE /api/todos/:id
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await Todo.findByIdAndDelete(id);
  res.json({ message: "Todo deleted" });
});

export default router;

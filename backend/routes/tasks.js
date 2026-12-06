const router = require("express").Router();
const auth = require("../middleware/auth");
const Task = require("../models/Task");

// Is file ke saare routes ke liye login zaroori
router.use(auth);

// Apne saare tasks dekho
router.get("/", async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (e) { next(e); }
});

// Naya task banao
router.post("/", async (req, res, next) => {
  try {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    if (!title) return res.status(400).json({ message: "Title required" });
    const task = await Task.create({ title, user: req.user.id });
    res.status(201).json(task);
  } catch (e) { next(e); }
});

// Task update karo (sirf title / done allowed)
router.put("/:id", async (req, res, next) => {
  try {
    const update = {};
    if (typeof req.body.title === "string" && req.body.title.trim())
      update.title = req.body.title.trim();
    if (typeof req.body.done === "boolean") update.done = req.body.done;

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      update,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (e) { next(e); }
});

// Task delete karo
router.delete("/:id", async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Deleted" });
  } catch (e) { next(e); }
});

module.exports = router;
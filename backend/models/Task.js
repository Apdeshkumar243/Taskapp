const mongoose = require("mongoose");
module.exports = mongoose.model("Task", new mongoose.Schema({
  title: { type: String, required: true },
  done: { type: Boolean, default: false },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true }));
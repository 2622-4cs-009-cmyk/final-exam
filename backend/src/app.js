const express = require("express");
const cors = require("cors");
const tasksRouter = require("./routes/tasks");

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/tasks", tasksRouter);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Body is not valid JSON" });
  }
  res.status(500).json({ message: "Server error" });
});

module.exports = app;
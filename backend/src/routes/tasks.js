const router = require("express").Router();
const db = require("../db");

function validate(body = {}, partial = false) {
  const data = {};
  for (const f of ["title", "description", "priority", "dueDate", "status"]) {
    const v = body[f];
    if (v === undefined) {
      if (!partial && f !== "status") return { error: `${f} is required` };
      continue;
    }
    if (typeof v !== "string" || !v.trim()) return { error: `${f} cannot be empty` };
    data[f] = v.trim();
  }
  if (data.priority && !["Low", "Medium", "High"].includes(data.priority)) return { error: "priority must be Low, Medium or High" };
  if (data.status && !["Pending", "Done"].includes(data.status)) return { error: "status must be Pending or Done" };
  if (data.dueDate) {
    const d = new Date(data.dueDate);
    if (isNaN(d) || d.toISOString().slice(0, 10) !== data.dueDate) return { error: "dueDate must be YYYY-MM-DD" };
  }
  if (!Object.keys(data).length) return { error: "No valid fields sent" };
  return { data };
}

const safe = (fn) => async (req, res, next) => { try { await fn(req, res); } catch (e) { next(e); } };
const notFound = (res) => res.status(404).json({ message: "Task not found" });
router.param("id", (req, res, next, id) => (/^\d+$/.test(id) ? next() : notFound(res)));
const table = () => db.from("tasks");

router.get("/", safe(async (req, res) => {
  const { data, error } = await table().select("*").order("id");
  if (error) throw error;
  res.json(data);
}));
router.get("/:id", safe(async (req, res) => {
  const { data, error } = await table().select("*").eq("id", req.params.id).maybeSingle();
  if (error) throw error;
  data ? res.json(data) : notFound(res);
}));
router.post("/", safe(async (req, res) => {
  const v = validate(req.body);
  if (v.error) return res.status(400).json({ message: v.error });
  const { data, error } = await table().insert(v.data).select().single();
  if (error) throw error;
  res.status(201).json(data);
}));
router.patch("/:id", safe(async (req, res) => {
  const v = validate(req.body, true);
  if (v.error) return res.status(400).json({ message: v.error });
  const { data, error } = await table().update(v.data).eq("id", req.params.id).select().maybeSingle();
  if (error) throw error;
  data ? res.json(data) : notFound(res);
}));
router.delete("/:id", safe(async (req, res) => {
  const { data, error } = await table().delete().eq("id", req.params.id).select().maybeSingle();
  if (error) throw error;
  data ? res.json({ message: "Task deleted" }) : notFound(res);
}));

module.exports = router;
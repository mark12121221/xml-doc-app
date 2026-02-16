import express from "express";
import { db } from "./db.js";

export const api = express.Router();

// GET /api/documents?category=iekšējs&importance=augsts&active=jā&sort=createdAt&order=desc&q=...
api.get("/documents", (req, res) => {
  const {
    category,
    importance,
    active,
    unit,
    fileType,
    q,
    sort = "createdAt",
    order = "desc",
  } = req.query;

  const allowedSort = new Set(["createdAt", "title", "readingMinutes", "importance", "category"]);
  const allowedOrder = new Set(["asc", "desc"]);
  const sortCol = allowedSort.has(sort) ? sort : "createdAt";
  const sortOrder = allowedOrder.has(String(order).toLowerCase()) ? String(order).toUpperCase() : "DESC";

  const where = [];
  const params = {};

  if (category) { where.push("category = @category"); params.category = category; }
  if (importance) { where.push("importance = @importance"); params.importance = importance; }
  if (active) { where.push("isActive = @active"); params.active = active; }
  if (unit) { where.push("responsibleUnit = @unit"); params.unit = unit; }
  if (fileType) { where.push("fileType = @fileType"); params.fileType = fileType; }
  if (q) { where.push("(title LIKE @q OR description LIKE @q)"); params.q = `%${q}%`; }

  const sql = `
    SELECT * FROM documents
    ${where.length ? "WHERE " + where.join(" AND ") : ""}
    ORDER BY ${sortCol} ${sortOrder}
    LIMIT 200
  `;

  const rows = db.prepare(sql).all(params);
  res.json(rows);
});

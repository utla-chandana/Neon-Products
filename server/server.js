import express from "express";
import db from "./db.js";

const app = express();

const base = `SELECT p.id, p.name, p.origin, p.moq, p.description, p.featured, c.name AS category
  FROM products p JOIN categories c ON c.id = p.category_id WHERE p.approved = 1`;

app.get("/api/categories", (req, res) =>
  res.json(db.prepare("SELECT * FROM categories").all()));

app.get("/api/products", (req, res) =>
  res.json(db.prepare(base).all()));

app.get("/api/search", (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json([]);
  const like = `%${q}%`;
  res.json(db.prepare(`${base} AND (p.name LIKE ? OR c.name LIKE ?)`).all(like, like));
});

app.use(express.json());

app.post("/api/enquiries", (req, res) => {
  const fields = ["product", "category", "quantity", "country", "terms", "requirements", "name", "email"];
  const v = fields.map(f => String(req.body?.[f] || "").trim());
  const [product, , quantity, country, , , name, email] = v;
  if (!product || !quantity || !country || !name || !email.includes("@"))
    return res.status(400).json({ error: "Fill all required fields with a valid email." });
  const r = db.prepare(`INSERT INTO enquiries (${fields}) VALUES (?,?,?,?,?,?,?,?)`).run(...v);
  res.status(201).json({ id: Number(r.lastInsertRowid) });
});

app.get("/api/suppliers", (req, res) =>
  res.json(db.prepare("SELECT * FROM suppliers WHERE verified = 1").all()));

app.listen(5000, () => console.log("Backend: http://localhost:5000"));
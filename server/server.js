import express from "express";
import db from "./db.js";

const app = express();
app.use(express.json());

const base = `SELECT p.id, p.name, p.origin, p.moq, p.description, p.featured, c.name AS category
  FROM products p JOIN categories c ON c.id = p.category_id WHERE p.approved = 1`;
const withMore = (cols) => base.replace("p.featured,", `p.featured, ${cols},`);
const all = (sql, ...v) => db.prepare(sql).all(...v);

app.get("/api/categories", (req, res) => res.json(all("SELECT * FROM categories")));
app.get("/api/products", (req, res) => res.json(all(base)));
app.get("/api/suppliers", (req, res) => res.json(all("SELECT * FROM suppliers WHERE verified = 1")));
app.get("/api/trade", (req, res) => res.json(all(withMore("p.direction, p.packaging, p.destination"))));
app.get("/api/details", (req, res) =>
  res.json(all(`SELECT p.*, c.name AS category FROM products p
    JOIN categories c ON c.id = p.category_id WHERE p.approved = 1`)));

app.get("/api/search", (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json([]);
  res.json(all(`${base} AND (p.name LIKE ? OR c.name LIKE ?)`, `%${q}%`, `%${q}%`));
});

app.post("/api/products/:id/view", (req, res) => {
  db.prepare("INSERT INTO views (product_id) SELECT id FROM products WHERE id = ?").run(Number(req.params.id));
  res.sendStatus(204);
});

app.get("/api/discover", (req, res) => {
  const q = withMore("p.listed_on");
  const top = (since) => all(`${q} AND p.id IN (SELECT product_id FROM views WHERE at >= ${since})
    ORDER BY (SELECT COUNT(*) FROM views v WHERE v.product_id = p.id AND v.at >= ${since}) DESC LIMIT 4`);
  res.json({
    popular: top("'2000-01-01'"),
    trending: top("datetime('now','-7 days')"),
    fresh: all(`${q} ORDER BY p.id DESC LIMIT 4`),
    all: all(q),
  });
});

app.post("/api/enquiries", (req, res) => {
  const fields = ["product", "category", "quantity", "country", "terms", "requirements", "name", "email"];
  const v = fields.map(f => String(req.body?.[f] || "").trim());
  const [product, , quantity, country, , , name, email] = v;
  if (!product || !quantity || !country || !name || !email.includes("@"))
    return res.status(400).json({ error: "Fill all required fields with a valid email." });
  const r = db.prepare(`INSERT INTO enquiries (${fields}) VALUES (?,?,?,?,?,?,?,?)`).run(...v);
  res.status(201).json({ id: Number(r.lastInsertRowid) });
});

app.listen(5000, () => console.log("Backend: http://localhost:5000"));
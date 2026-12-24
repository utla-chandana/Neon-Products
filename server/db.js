import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("neon.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS categories (id INTEGER PRIMARY KEY, name TEXT UNIQUE);
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY, name TEXT UNIQUE, category_id INTEGER,
    origin TEXT, moq TEXT, description TEXT,
    approved INTEGER DEFAULT 0, featured INTEGER DEFAULT 0
  );
`);

const categories = ["Machinery, Tools & Industrial Equipment", "Electronics & Electrical Equipment",
  "Agriculture & Agricultural Commodities", "Food, Fruits & Beverages",
  "Medical, Healthcare & Pharmaceuticals", "Automobiles & Automotive Components",
  "Chemicals & Petrochemical Products", "Metals, Minerals & Raw Materials",
  "Textiles, Apparel & Garments", "Furniture, Home & Interior Products",
  "Construction & Building Materials", "Packaging & Paper Products",
  "Consumer Goods & General Merchandise", "Renewable Energy & Power Equipment",
  "Safety & Protective Equipment", "Marine, Shipping & Logistics Equipment"];

const addCategory = db.prepare("INSERT OR IGNORE INTO categories (name) VALUES (?)");
categories.forEach(c => addCategory.run(c));

// Demo data
const addProduct = db.prepare(`INSERT OR IGNORE INTO products
  (name, category_id, origin, moq, description, approved, featured)
  VALUES (?, (SELECT id FROM categories WHERE name = ?), ?, ?, ?, 1, 1)`);

[
  ["Basmati Rice", categories[2], "India", "1 ton", "Long grain aromatic rice."],
  ["Industrial Water Pump", categories[0], "India", "5 units", "Pump for industrial water transfer."],
  ["Solar Panel 540W", categories[13], "India", "20 units", "Panel for commercial rooftops."],
  ["Cotton Fabric", categories[8], "India", "500 metres", "Woven cotton for garments."],
].forEach(p => addProduct.run(...p));

db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY, product TEXT, category TEXT, quantity TEXT, country TEXT,
  terms TEXT, requirements TEXT, name TEXT, email TEXT,
  status TEXT DEFAULT 'Received', created TEXT DEFAULT CURRENT_TIMESTAMP)`);

db.exec(`CREATE TABLE IF NOT EXISTS suppliers (
  id INTEGER PRIMARY KEY, name TEXT UNIQUE, country TEXT,
  capabilities TEXT, verified INTEGER DEFAULT 0)`);

const addSupplier = db.prepare(
  "INSERT OR IGNORE INTO suppliers (name, country, capabilities, verified) VALUES (?, ?, ?, 1)");
addSupplier.run("Demo Agro Supplier", "India", "Rice and spices sourcing");
addSupplier.run("Demo Engineering Supplier", "India", "Pumps and industrial tools");

db.exec(`CREATE TABLE IF NOT EXISTS views (product_id INTEGER, at TEXT DEFAULT CURRENT_TIMESTAMP)`);
try { db.exec("ALTER TABLE products ADD COLUMN listed_on TEXT"); } catch {}

[
  ["Sona Masoori Rice", categories[2], "India", "1 ton", "Medium grain rice."],
  ["Submersible Pump", categories[0], "India", "5 units", "Pump for borewells."],
].forEach(p => addProduct.run(...p));

db.exec("UPDATE products SET listed_on = date('now') WHERE listed_on IS NULL");

for (const col of ["direction TEXT DEFAULT 'Export'", "packaging TEXT", "destination TEXT"]) {
  try { db.exec(`ALTER TABLE products ADD COLUMN ${col}`); } catch {}
}

[
  ["Digital Multimeter", categories[1], "China", "50 units", "Handheld electrical tester."],
  ["Truck Brake Pads", categories[5], "Germany", "100 sets", "Brake pads for commercial vehicles."],
  ["Hospital Bed", categories[4], "India", "10 units", "Manually adjustable bed."],
  ["Kitchen Storage Set", categories[12], "Vietnam", "200 sets", "Home storage containers."],
].forEach(p => addProduct.run(...p));

db.exec(`UPDATE products SET direction = 'Import', destination = 'India' WHERE origin != 'India';
  UPDATE products SET destination = 'On request' WHERE destination IS NULL;
  UPDATE products SET packaging = 'Confirmed in quotation' WHERE packaging IS NULL;
  UPDATE products SET listed_on = date('now') WHERE listed_on IS NULL`);
export default db;
import { useEffect, useState } from "react";
import Compare from "./Compare.jsx";

const load = (key) => {
  try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
};

function ProductCard({ p, saved, onSave, onView }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="card">
      <h3>{p.name}</h3>
      <p>{p.category}</p>
      <p>Origin: {p.origin}<br />MOQ: {p.moq}</p>
      {open && <p>{p.description}</p>}
      <button className="outline" onClick={() => { if (!open) onView(p.id); setOpen(!open); }}>
        {open ? "Hide details" : "View details"}
      </button>
      <button className="outline" onClick={() => onSave(p.id)}>{saved ? "♥ Saved" : "♡ Save"}</button>
    </article>
  );
}

export default function Products() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const [wishlist, setWishlist] = useState(() => load("wishlist"));
  const [viewed, setViewed] = useState(() => load("viewed"));

  useEffect(() => {
    const get = (url) => fetch(url).then(r => { if (!r.ok) throw new Error(); return r.json(); });
    Promise.all([get("/api/categories"), get("/api/products")])
      .then(([c, p]) => { setCategories(c); setProducts(p); })
      .catch(() => setError("Products could not load. Check that the backend is running."));
  }, []);

  useEffect(() => { localStorage.setItem("wishlist", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("viewed", JSON.stringify(viewed)); }, [viewed]);

  const toggle = (id) => setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);
  const view = (id) => setViewed(v => [id, ...v.filter(x => x !== id)].slice(0, 4));
  const record = (id) => { view(id); fetch(`/api/products/${id}/view`, { method: "POST" }); };
  const shown = selected ? products.filter(p => p.category === selected) : products;
  const pick = (ids) => ids.map(id => products.find(p => p.id === id)).filter(Boolean);
  const cards = (list) => (
    <div className="grid">
      {list.map(p => <ProductCard key={p.id} p={p} saved={wishlist.includes(p.id)} onSave={toggle} onView={record} />)}
    </div>
  );

  return (
    <main className="wrap">
      <section id="all-categories">
        <h2>Product categories</h2>
        <div className="chips">
          <button className={selected ? "" : "on"} onClick={() => setSelected("")}>All</button>
          {categories.map(c => (
            <button key={c.id} className={selected === c.name ? "on" : ""} onClick={() => setSelected(c.name)}>{c.name}</button>
          ))}
        </div>
      </section>
      <section id="products">
        <h2>Featured products (demo data)</h2>
        <p role="status">{error || (shown.length === 0 ? "No products in this category yet." : "")}</p>
        {cards(shown)}
      </section>
      <Compare products={products} />
      <section id="wishlist">
        <h2>Your wishlist</h2>
        {wishlist.length === 0 ? <p>Tap ♡ Save on a product to keep it here.</p>
          : <>{cards(pick(wishlist))}<p><a className="outline" href="#request-quote">Enquire about saved products</a></p></>}
      </section>
      <section id="recently-viewed">
        <h2>Recently viewed</h2>
        {viewed.length === 0 ? <p>Products you open will appear here.</p> : cards(pick(viewed))}
      </section>
    </main>
  );
}
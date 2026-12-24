import { useEffect, useState } from "react";

const get = (url) => fetch(url).then(r => r.ok ? r.json() : []);

export default function Match() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [need, setNeed] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    get("/api/details").then(setProducts).catch(() => {});
    get("/api/suppliers").then(setSuppliers).catch(() => {});
  }, []);

  const words = need.toLowerCase().split(/\W+/).filter(w => w.length > 2);
  const rank = (list, text) => list
    .map(item => ({ item, hits: words.filter(w => text(item).toLowerCase().includes(w)) }))
    .filter(x => x.hits.length > 0)
    .sort((a, b) => b.hits.length - a.hits.length)
    .slice(0, 4);

  const foundProducts = rank(products, p => `${p.name} ${p.category} ${p.description}`);
  const foundSuppliers = rank(suppliers.filter(s => !country || s.country === country),
    s => `${s.name} ${s.capabilities}`);

  const cards = (list, detail) => list.length === 0 ? <p>No match yet. Send a sourcing request.</p> : (
    <div className="grid">
      {list.map(({ item, hits }) => (
        <article className="card" key={item.id}>
          <h3>{item.name}</h3>
          <p>{detail(item)}</p>
          <p>Matched: {hits.join(", ")}</p>
          <a className="outline" href="#request-quote">Send enquiry</a>
        </article>
      ))}
    </div>
  );

  return (
    <section className="wrap" id="ai-discovery">
      <h2>Smart product discovery</h2>
      <p>Describe what you need. Suggestions are based on keyword matching with demo listings.</p>
      <div className="chips">
        <input value={need} onChange={e => setNeed(e.target.value)} placeholder="Example: water pump for farm" />
        <select value={country} onChange={e => setCountry(e.target.value)} aria-label="Supplier country">
          <option value="">Supplier country: all</option>
          {[...new Set(suppliers.map(s => s.country))].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      {words.length > 0 && (
        <>
          <h3>Matching products</h3>
          {cards(foundProducts, p => p.description)}
          <h3>Suggested suppliers (demo)</h3>
          {cards(foundSuppliers, s => s.capabilities)}
        </>
      )}
    </section>
  );
}
import { useState } from "react";

const tabs = ["AI Mode ✦", "Products", "Manufacturers", "Worldwide"];

export default function Hero() {
  const [tab, setTab] = useState("Products");
  const [q, setQ] = useState("");
  const [results, setResults] = useState(null);
  const [message, setMessage] = useState("");
  const [recent, setRecent] = useState(() => {
    try { return JSON.parse(localStorage.getItem("recent")) || []; } catch { return []; }
  });

  async function search(text = q) {
    if (!text.trim()) return setMessage("Type a product name or category.");
    setMessage("Searching…");
    try {
      const res = await fetch("/api/search?q=" + encodeURIComponent(text));
      if (!res.ok) throw new Error();
      setResults(await res.json());
      setMessage("");
      const next = [text, ...recent.filter(r => r !== text)].slice(0, 5);
      setRecent(next);
      localStorage.setItem("recent", JSON.stringify(next));
    } catch {
      setMessage("Search failed. Check that the backend is running.");
    }
  }

  const pickFile = (e) =>
    e.target.files[0] && setMessage(`Selected ${e.target.files[0].name}. File matching is not connected yet.`);

  return (
    <section className="hero">
      <div className="tabs">
        {tabs.map(t => <button key={t} className={t === tab ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      <form className="box" onSubmit={e => { e.preventDefault(); search(); }}>
        <div className="row">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Shipping" list="suggest" aria-label="Search products" />
          {q && <button type="button" className="x" aria-label="Clear" onClick={() => { setQ(""); setResults(null); }}>✕</button>}
        </div>
        <datalist id="suggest">
          {["Rice", "Solar", "Cotton", "Pump", ...recent].map((s, i) => <option key={i} value={s} />)}
        </datalist>
        <div className="row">
          <label>📷 Image Search<input type="file" accept="image/*" hidden onChange={pickFile} /></label>
          <label>📄 Search with File<input type="file" accept=".pdf,.doc,.docx" hidden onChange={pickFile} /></label>
          <button className="go">🔍 Search</button>
        </div>
      </form>

      {recent.length > 0 && (
        <p className="recent">Recent: {recent.map(r => <button key={r} onClick={() => { setQ(r); search(r); }}>{r}</button>)}</p>
      )}
      <p role="status">{message}</p>
      {results && (
        <ul className="results">
          {results.length === 0 ? <li>No products found. Try another word.</li>
            : results.map(p => <li key={p.id}><b>{p.name}</b> <small>{p.category} (demo)</small></li>)}
        </ul>
      )}

      <h1>Source products from around the world</h1>
      <p>Find suppliers, compare specifications and send enquiries for export and import.</p>
      <a className="go" href="#products">Explore Products</a>
      <a className="outline" href="#request-quote">Request a Quote</a>
        </section>
  );
}
import { useEffect, useState } from "react";

export default function Details() {
  const [list, setList] = useState([]);
  const [f, setF] = useState({ text: "", category: "", origin: "" });
  const [id, setId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/details")
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setList)
      .catch(() => setError("Could not load. Check that the backend is running."));
  }, []);

  const options = (key) => [...new Set(list.map(p => p[key]))];
  const shown = list.filter(p =>
    (!f.category || p.category === f.category) &&
    (!f.origin || p.origin === f.origin) &&
    `${p.name} ${p.description} ${p.moq}`.toLowerCase().includes(f.text.toLowerCase()));
  const p = list.find(x => x.id === id);

  const select = (key, label) => (
    <select value={f[key]} onChange={e => setF({ ...f, [key]: e.target.value })} aria-label={label}>
      <option value="">{label}: all</option>
      {options(key).map(v => <option key={v}>{v}</option>)}
    </select>
  );

  return (
    <section className="wrap" id="filters">
      <h2>Find product details</h2>
      <p role="status">{error}</p>
      <div className="chips">
        <input value={f.text} onChange={e => setF({ ...f, text: e.target.value })} placeholder="Name, description or MOQ" />
        {select("category", "Category")}
        {select("origin", "Origin")}
      </div>
      <br />
      <div className="chips">
        {shown.map(x => <button key={x.id} className={x.id === id ? "on" : ""} onClick={() => setId(x.id)}>{x.name}</button>)}
        {shown.length === 0 && <p>No matching products.</p>}
      </div>
      {p && (
        <div className="scroll">
          <table>
            <tbody>
              {[
                ["Product", p.name], ["Description", p.description], ["Category", p.category],
                ["Origin", p.origin], ["Minimum order", p.moq],
                ["Packaging and customisation", p.packaging || "Confirmed in quotation"],
                ["Availability and lead time", "Confirmed in quotation"],
                ["Dimensions, weight, material, grade", "Not yet provided by supplier"],
                ["Certificates and test reports", "No verified document uploaded"],
                ["Supplier", "Shared after enquiry"],
              ].map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}
            </tbody>
          </table>
          <p><a className="outline" href="#request-quote">Request quotation</a></p>
        </div>
      )}
    </section>
  );
}
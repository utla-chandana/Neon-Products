import { useEffect, useState } from "react";

export default function Suppliers() {
  const [list, setList] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/suppliers")
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setList)
      .catch(() => setError("Suppliers could not load. Check that the backend is running."));
  }, []);

  return (
    <section className="wrap" id="verified-manufacturers">
      <h2>Manufacturers and suppliers (demo data)</h2>
      <p role="status">{error}</p>
      <div className="grid">
        {list.map(s => (
          <article className="card" key={s.id}>
            <h3>{s.name}</h3>
            <p>Country: {s.country}</p>
            <p>{s.capabilities}</p>
            <p>Status: verified (demo record)</p>
            <a className="outline" href="#request-quote">Send enquiry</a>
          </article>
        ))}
      </div>
    </section>
  );
}
import { useEffect, useState } from "react";

export default function Discover() {
  const [data, setData] = useState({ popular: [], trending: [], fresh: [], all: [] });
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/discover")
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setData)
      .catch(() => setError("Could not load. Check that the backend is running."));
  }, []);

  let viewed = [];
  try { viewed = JSON.parse(localStorage.getItem("viewed")) || []; } catch {}
  const last = data.all.find(p => p.id === viewed[0]);
  const recommended = last ? data.all.filter(p => p.category === last.category && p.id !== last.id) : [];

  const groups = [
    ["Popular products", data.popular, "Open a product's details to see popular items."],
    ["Trending this week", data.trending, "No activity this week yet."],
    ["New arrivals", data.fresh, "No new products."],
    ["Recommended for you", recommended, "View a product to get suggestions."],
  ];

  return (
    <div className="wrap">
      <p role="status">{error}</p>
      {groups.map(([title, list, empty]) => (
        <section key={title}>
          <h2>{title}</h2>
          {list.length === 0 && <p>{empty}</p>}
          <div className="grid">
            {list.map(p => (
              <article className="card" key={p.id}>
                <h3>{p.name}</h3>
                <p>{p.category}</p>
                <p>Origin: {p.origin}<br />Listed: {p.listed_on}</p>
                <a className="outline" href="#request-quote">Request quote</a>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
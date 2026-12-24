import { useEffect, useState } from "react";

const groups = [
  ["Industrial and commercial", ["Machinery", "Metals"], "Machinery, manufacturing equipment, tools, raw materials, commercial equipment, spare parts"],
  ["Agricultural and food", ["Agriculture", "Food"], "Grains, fruits and vegetables, spices, seeds, processed food, other agricultural products"],
  ["Electronics and technology", ["Electronics"], "Components, electrical equipment, industrial electronics, computers, semiconductors, technology equipment"],
  ["Automotive and transportation", ["Automobiles"], "Passenger and commercial vehicles, spare parts, tyres, batteries, engines, transport equipment"],
  ["Medical and healthcare", ["Medical"], "Medical, hospital and laboratory equipment, supplies, consumables. Compliance certificates are checked per order"],
  ["Consumer and lifestyle", ["Textiles", "Furniture", "Consumer"], "Clothing, footwear, furniture, home and kitchen, personal care, general merchandise"],
];

const Cards = ({ list }) => list.length === 0 ? <p>No listings yet. Send a sourcing enquiry.</p> : (
  <div className="grid">
    {list.map(p => (
      <article className="card" key={p.id}>
        <h3>{p.name}</h3>
        <p>{p.category}<br />{p.description}</p>
        <p>Origin: {p.origin}<br />Destination: {p.destination}<br />MOQ: {p.moq}<br />Packaging: {p.packaging}</p>
        <p>Supplier details are shared after enquiry.</p>
        <a className="outline" href="#request-quote">{p.direction} enquiry</a>
      </article>
    ))}
  </div>
);

export default function Trade() {
  const [list, setList] = useState([]);
  const [country, setCountry] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/trade")
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setList)
      .catch(() => setError("Could not load. Check that the backend is running."));
  }, []);

  const countries = ["All", ...new Set(list.map(p => p.origin))];

  return (
    <div className="wrap">
      <p role="status">{error}</p>
      <section id="worldwide">
        <h2>Worldwide product sourcing</h2>
        <div className="chips">
          {countries.map(c => <button key={c} className={c === country ? "on" : ""} onClick={() => setCountry(c)}>{c}</button>)}
        </div>
        <br />
        <Cards list={country === "All" ? list : list.filter(p => p.origin === country)} />
      </section>
      <section>
        <h2>Export products</h2>
        <p>Typical documents: commercial invoice, packing list, certificate of origin.</p>
        <Cards list={list.filter(p => p.direction === "Export")} />
      </section>
      <section>
        <h2>Import products</h2>
        <p>Import licences and duties depend on the product and destination.</p>
        <Cards list={list.filter(p => p.direction === "Import")} />
      </section>
      {groups.map(([title, keys, types]) => (
        <section key={title}>
          <h2>{title} products</h2>
          <p>{types}.</p>
          <Cards list={list.filter(p => keys.some(k => p.category.startsWith(k)))} />
        </section>
      ))}
    </div>
  );
}
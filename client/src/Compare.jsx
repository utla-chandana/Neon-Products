import { useState } from "react";

const rows = [["Category", "category"], ["Origin", "origin"], ["MOQ", "moq"], ["Description", "description"]];

export default function Compare({ products }) {
  const [ids, setIds] = useState([]);
  const toggle = (id) => setIds(x => x.includes(id) ? x.filter(i => i !== id) : [...x, id].slice(-3));
  const chosen = products.filter(p => ids.includes(p.id));

  return (
    <section id="compare">
      <h2>Compare products</h2>
      <p>Choose 2 or 3 products.</p>
      <div className="chips">
        {products.map(p => (
          <button key={p.id} className={ids.includes(p.id) ? "on" : ""} onClick={() => toggle(p.id)}>{p.name}</button>
        ))}
      </div>
      {chosen.length > 1 && (
        <div className="scroll">
          <table>
            <thead>
              <tr><th>Detail</th>{chosen.map(p => <th key={p.id}>{p.name}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map(([label, key]) => (
                <tr key={key}><th>{label}</th>{chosen.map(p => <td key={p.id}>{p[key]}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
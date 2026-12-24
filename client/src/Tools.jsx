import { useEffect, useState } from "react";

// Demo indicative prices and rates, not quotations
const prices = { "Basmati Rice": 80000, "Industrial Water Pump": 12000, "Solar Panel 540W": 11000, "Cotton Fabric": 120 };
const rates = { INR: 1, USD: 0.012, EUR: 0.011 };
const words = {
  English: ["Data sheets and prices", "Choose a product", "Download data sheet", "Indicative price (demo)"],
  "తెలుగు": ["డేటా షీట్లు మరియు ధరలు", "ఉత్పత్తిని ఎంచుకోండి", "డేటా షీట్ డౌన్‌లోడ్", "అంచనా ధర (డెమో)"],
  "हिन्दी": ["डेटा शीट और कीमतें", "उत्पाद चुनें", "डेटा शीट डाउनलोड करें", "अनुमानित कीमत (डेमो)"],
};

export default function Tools() {
  const [list, setList] = useState([]);
  const [id, setId] = useState("");
  const [currency, setCurrency] = useState("INR");
  const [lang, setLang] = useState("English");

  useEffect(() => {
    fetch("/api/details").then(r => r.ok ? r.json() : []).then(setList).catch(() => {});
  }, []);

  const [title, choose, download, priceLabel] = words[lang];
  const p = list.find(x => String(x.id) === id);
  const price = p && prices[p.name];

  function save() {
    const text = [`Product: ${p.name}`, `Category: ${p.category}`, `Origin: ${p.origin}`,
      `MOQ: ${p.moq}`, `Description: ${p.description}`, "Demo data. Confirm details in a quotation."].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = `${p.name}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <section className="wrap" id="data-sheets">
      <h2>{title}</h2>
      <div className="chips">
        <select value={lang} onChange={e => setLang(e.target.value)} aria-label="Language">
          {Object.keys(words).map(l => <option key={l}>{l}</option>)}
        </select>
        <select value={currency} onChange={e => setCurrency(e.target.value)} aria-label="Currency">
          {Object.keys(rates).map(c => <option key={c}>{c}</option>)}
        </select>
        <select value={id} onChange={e => setId(e.target.value)} aria-label={choose}>
          <option value="">{choose}</option>
          {list.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select>
      </div>
      {p && (
        <>
          <p>{priceLabel}: {price ? `${currency} ${(price * rates[currency]).toFixed(2)}` : "On request"}</p>
          <button className="go" onClick={save}>{download}</button>
        </>
      )}
    </section>
  );
}
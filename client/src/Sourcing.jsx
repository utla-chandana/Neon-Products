import { useState } from "react";

const codes = [
  ["Rice", "1006"], ["Water pumps", "8413"], ["Solar panels (PV modules)", "8541.43"],
  ["Woven cotton fabric", "5208 / 5209"], ["Vehicle brake parts", "8708.30"],
];

function EnquiryForm({ type, title, extra }) {
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    data.category = type;
    data.requirements = `${extra}: ${data.extra}. Details: ${data.details}`;
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const out = await res.json();
      if (!res.ok) return setMessage(out.error);
      setMessage(`Request sent. Your enquiry number is ${out.id}.`);
      form.reset();
    } catch {
      setMessage("Could not send. Check that the backend is running.");
    }
  }

  return (
    <section>
      <h2>{title}</h2>
      <form className="quote" onSubmit={submit}>
        <input name="product" placeholder="Product *" required />
        <input name="quantity" placeholder="Quantity *" required />
        <input name="country" placeholder="Delivery destination *" required />
        <input name="extra" placeholder={extra} />
        <input name="name" placeholder="Your name *" required />
        <input name="email" type="email" placeholder="Email *" required />
        <textarea name="details" placeholder="Specifications and packaging needs" />
        <button className="go">Send request</button>
      </form>
      <p role="status">{message}</p>
    </section>
  );
}

export default function Sourcing() {
  return (
    <div className="wrap">
      <EnquiryForm type="Bulk purchase" title="Bulk purchase enquiry" extra="Expected purchase timeline" />
      <EnquiryForm type="Sourcing" title="Product sourcing request" extra="Preferred sourcing country" />
      <section>
        <h2>Trade information and HS codes</h2>
        <p>Origin, destination, duties and licences depend on the product and market.</p>
        <div className="scroll">
          <table>
            <thead><tr><th>Product group</th><th>HS heading (indicative)</th></tr></thead>
            <tbody>{codes.map(([p, c]) => <tr key={p}><td>{p}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <p>Confirm the final classification with a customs broker.</p>
      </section>
    </div>
  );
}
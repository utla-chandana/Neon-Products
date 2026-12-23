import { useState } from "react";

export default function Quote() {
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) return setMessage(data.error);
      setMessage(`Enquiry sent. Your enquiry number is ${data.id}.`);
      form.reset();
    } catch {
      setMessage("Could not send. Check that the backend is running.");
    }
  }

  return (
    <section className="wrap" id="request-quote">
      <h2 id="get-quote">Request a quotation</h2>
      <form className="quote" onSubmit={submit}>
        <input name="product" placeholder="Product name *" required />
        <input name="category" placeholder="Category" />
        <input name="quantity" placeholder="Required quantity *" required />
        <input name="country" placeholder="Destination country *" required />
        <select name="terms"><option>FOB</option><option>CIF</option><option>EXW</option><option>DDP</option></select>
        <input name="name" placeholder="Your name *" required />
        <input name="email" type="email" placeholder="Email *" required />
        <textarea name="requirements" placeholder="Additional requirements" />
        <button className="go">Send enquiry</button>
      </form>
      <p role="status">{message}</p>
    </section>
  );
}
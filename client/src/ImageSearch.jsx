import { useState } from "react";

let modelPromise;
function getModel() {
  modelPromise ??= (async () => {
    await import("@tensorflow/tfjs");
    const mobilenet = await import("@tensorflow-models/mobilenet");
    return mobilenet.load();
  })().catch(e => { modelPromise = undefined; throw e; });
  return modelPromise;
}

export default function ImageSearch() {
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [found, setFound] = useState([]);

  async function pick(e) {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setFound([]);
    setMessage("Checking image… first time takes longer.");
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const model = await getModel();
      const guesses = await model.classify(img);
      const products = await fetch("/api/details").then(r => r.json());
      const words = guesses.flatMap(g => g.className.toLowerCase().split(/\W+/)).filter(w => w.length > 3);
      setFound(products.filter(p => words.some(w => `${p.name} ${p.description}`.toLowerCase().includes(w))));
      setMessage(`Image looks like: ${guesses.map(g => g.className).join("; ")}`);
    } catch {
      setMessage("Could not check the image. Check your internet and backend.");
    }
  }

  return (
    <section className="wrap" id="image-search">
      <h2>Search by image</h2>
      <input type="file" accept="image/*" onChange={pick} />
      {preview && <p><img src={preview} alt="Uploaded product" width="220" /></p>}
      <p role="status">{message}</p>
      {found.length > 0
        ? <ul>{found.map(p => <li key={p.id}>{p.name} ({p.origin})</li>)}</ul>
        : preview && <p><a className="outline" href="#request-quote">Send an enquiry for this product</a></p>}
    </section>
  );
}
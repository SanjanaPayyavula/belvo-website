import { useState } from "react";
import { resultCategories } from "@/content/results";

export default function ResultsSection() {
  const categories = resultCategories.filter((c) => c.images.length > 0);
  const [active, setActive] = useState(0);
  if (categories.length === 0) return null;
  const current = categories[active];

  return (
    <section id="results" style={{ background: "#050308", color: "#fff", padding: "72px 24px", textAlign: "center" }}>
      <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, marginBottom: 12 }}>Our results</h2>
      <p style={{ maxWidth: 640, margin: "0 auto 28px", opacity: 0.75 }}>
        Campaign work completed by the Belvo team in collaboration with KG Digital Services.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, marginBottom: 32 }}>
        {categories.map((c, i) => (
          <button
            key={c.name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            style={{ padding: "10px 18px", borderRadius: 999, border: "1px solid rgba(123,47,190,0.5)", background: i === active ? "#7b2fbe" : "transparent", color: "#fff", cursor: "pointer" }}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gap: 20 }}>
        {current.images.map((src, i) => (
          <img key={src} src={src} alt={`${current.name} result ${i + 1}`} loading="lazy" style={{ width: "100%", borderRadius: 12 }} />
        ))}
      </div>
    </section>
  );
}

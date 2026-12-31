import ResultsSection from "@/sections/ResultsSection";
import BookACall from "@/sections/BookACall";
import Footer from "@/sections/Footer";

const steps = [
  ["Traffic", "Google and Meta Ads"],
  ["Landing page", "Built for the campaign"],
  ["Lead", "Enquiry captured"],
  ["Follow-up", "Quick response"],
  ["Conversion", "Enquiry to customer"],
  ["Revenue", "Measured and reviewed"],
];

export default function Results() {
  return (
    <>
      <header style={{ background: "#050308", color: "#fff", padding: "140px 24px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", fontWeight: 800 }}>Campaign results</h1>
        <p style={{ maxWidth: 560, margin: "16px auto 0", opacity: 0.75 }}>
          Browse campaign screenshots by category.
        </p>
      </header>
      <ResultsSection />
      <section style={{ background: "#050308", color: "#fff", padding: "56px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 800, marginBottom: 28 }}>From clicks to customers</h2>
        <ol style={{ listStyle: "none", padding: 0, maxWidth: 1000, margin: "0 auto", display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
          {steps.map(([title, text], i) => (
            <li key={title} style={{ border: "1px solid rgba(123,47,190,0.4)", borderRadius: 14, padding: 18 }}>
              <div style={{ color: "#b57bee", fontWeight: 700 }}>{i + 1}</div>
              <strong>{title}</strong>
              <div style={{ opacity: 0.7, fontSize: 14 }}>{text}</div>
            </li>
          ))}
        </ol>
      </section>
      <BookACall />
      <Footer />
    </>
  );
}

const apps = [
  {
    name: "CartUp",
    builtFor: "US-Bangla Group",
    desc: "E-commerce marketplace for verified sellers and brands across Bangladesh, with multiple payment options, flash sales, image search and live order tracking.",
  },
  {
    name: "MedEx",
    builtFor: "MedEx",
    desc: "Medicine reference app with brand and generic search and drug information in Bangla and English.",
  },
  {
    name: "FirstTrip",
    builtFor: "US-Bangla Group",
    desc: "Travel booking app for flights, hotels, holiday packages and visa requests.",
  },
  {
    name: "YSpark",
    builtFor: "ACI Motors, at ACI",
    desc: "Companion app for Yamaha motorcycle owners, with service booking, service history and a dealer locator.",
  },
  {
    name: "Vision BC",
    builtFor: "ACI, at ACI",
    desc: "B2B field-sales platform for FMCG distribution teams.",
  },
  {
    name: "ACI EcoLink",
    builtFor: "ACI Renewable Energy, at ACI",
    desc: "After-sales app with warranty activation, troubleshooting and service requests.",
  },
  {
    name: "Camera Competition",
    builtFor: "UK Competitions Ltd",
    desc: "Prize-draw app for camera giveaways, with ticket entry and checkout.",
  },
  {
    name: "Habi Apulia",
    builtFor: "HABI",
    desc: "Tourism guide to Monopoli, Italy, with maps, listings and event alerts.",
  },
  {
    name: "Prottoyon",
    builtFor: "the Olivine team (features contributed as a trainee)",
    desc: "Municipal certificate service for Bangladeshi citizens, with online applications, fee payment and approvals.",
  },
  {
    name: "Charity",
    builtFor: "the Olivine team (features contributed as a trainee)",
    desc: "Government fund-allocation app for charity.gov.bd, with aid applications and verification.",
  },
  {
    name: "Vishvavahini",
    builtFor: "BSS Insight",
    desc: "Apple TV app for Vishvavahini TV, with a browsable content library.",
  },
  {
    name: "Hausly",
    builtFor: "Hausly",
    desc: "Stays marketplace with map search, booking management and a host dashboard.",
  },
  {
    name: "ACI Quiz",
    builtFor: "ACI, at ACI",
    desc: "Offline trivia app for iOS with nine topics and explanations after each answer.",
  },
];

export default function DeveloperAppsSection() {
  return (
    <section id="developer-apps" style={{ background: "#050308", color: "#fff", padding: "72px 24px", textAlign: "center" }}>
      <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, marginBottom: 12 }}>Apps our developers have worked on</h2>
      <p style={{ opacity: 0.7, marginBottom: 32 }}>Previous work, delivered before and outside Belvo.</p>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20 }}>
        {apps.map((app) => (
          <article key={app.name} style={{ flex: "1 1 280px", maxWidth: 420, padding: 24, borderRadius: 16, border: "1px solid rgba(123,47,190,0.4)", textAlign: "left" }}>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>{app.name}</h3>
            <p style={{ color: "#c794ff", fontSize: "0.85rem", margin: "4px 0 12px" }}>{app.builtFor.startsWith("the Olivine") ? "With" : "Built for"} {app.builtFor}</p>
            <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{app.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

import { useLocation } from "wouter";
import VelqoPricing from "./VelqoPricing";
import logoImg from "../assets/velqo-logo.png";

export default function PricingPage() {
  const [, navigate] = useLocation();

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(150deg,#07030f 0%,#0f0622 45%,#080d1a 100%)" }}>
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(7,3,15,0.85)", backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(139,92,246,0.12)",
        padding: "0 32px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <button
          onClick={() => navigate("/")}
          style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0 }}
        >
          <img src={logoImg} alt="Velqo" style={{ height: 36, width: 36, borderRadius: 8, objectFit: "cover" }} />
          <span style={{ color: "white", fontWeight: 800, fontSize: 18, fontFamily: "'Segoe UI',system-ui,sans-serif" }}>
            Velqo <span style={{ background: "linear-gradient(90deg,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI 2.0</span>
          </span>
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => navigate("/")}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 18px", color: "#94a3b8", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "'Segoe UI',system-ui,sans-serif" }}
            onMouseEnter={e => (e.currentTarget.style.color = "white")}
            onMouseLeave={e => (e.currentTarget.style.color = "#94a3b8")}
          >
            ← হোমে ফিরুন
          </button>
          <button
            onClick={() => navigate("/register")}
            style={{ background: "linear-gradient(90deg,#6d28d9,#8b5cf6)", border: "none", borderRadius: 8, padding: "8px 20px", color: "white", cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "'Segoe UI',system-ui,sans-serif" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            Get Started Free
          </button>
        </div>
      </nav>

      <VelqoPricing />
    </div>
  );
}

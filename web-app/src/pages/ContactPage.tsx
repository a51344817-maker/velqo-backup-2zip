import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 15px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    color: "white",
    fontSize: 13,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 12,
    color: "#94a3b8",
    display: "block",
    marginBottom: 8,
    fontWeight: 600,
    letterSpacing: "0.5px",
  };

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <DashboardLayout>
      <div style={{ padding: "36px 32px", maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(139,92,246,0.12)", border: "1px solid rgba(167,139,250,0.28)", borderRadius: "999px", padding: "5px 16px", fontSize: 11, letterSpacing: "2px", color: "#c4b5fd", textTransform: "uppercase", marginBottom: 16 }}>
            📬 Contact Us
          </div>
          <h1 style={{ fontSize: "clamp(24px,3.5vw,38px)", fontWeight: 800, margin: "0 0 10px", color: "white", lineHeight: 1.2 }}>
            Get In{" "}
            <span style={{ background: "linear-gradient(90deg,#a78bfa,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Touch
            </span>
          </h1>
          <p style={{ color: "#64748b", fontSize: 14, margin: 0, lineHeight: 1.7 }}>
            Have questions? We'd love to hear from you. Send us a message and we'll respond within 24 hours.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 32, alignItems: "start" }}>

          {/* LEFT — Contact Form */}
          <div style={{ background: "#0f1223", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 22, padding: "36px 32px" }}>
            <h2 style={{ margin: "0 0 26px", fontSize: 18, fontWeight: 800, color: "white" }}>Send a Message</h2>

            {sent && (
              <div style={{ background: "rgba(34,211,102,0.1)", border: "1px solid rgba(34,211,102,0.3)", borderRadius: 10, padding: "12px 16px", marginBottom: 20, color: "#4ade80", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                ✅ Message sent! We'll reply within 24 hours.
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    placeholder="e.g. Karim Hossain"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.6)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.6)")}
                    onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Subject *</label>
                <input
                  placeholder="How can we help you?"
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  style={inputStyle}
                  onFocus={e => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.6)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>

              <div>
                <label style={labelStyle}>Message *</label>
                <textarea
                  placeholder="Write your message here..."
                  rows={6}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                  onFocus={e => (e.currentTarget.style.borderColor = "rgba(139,92,246,0.6)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
                />
              </div>

              <button
                onClick={handleSend}
                style={{ width: "100%", padding: "14px", background: "linear-gradient(90deg,#7c3aed,#8b5cf6,#06b6d4)", border: "none", borderRadius: 12, color: "white", fontWeight: 800, fontSize: 15, cursor: "pointer", letterSpacing: "0.3px", transition: "opacity 0.2s, transform 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.opacity = "0.88"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Send Message →
              </button>
            </div>
          </div>

          {/* RIGHT — Contact Info Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

            {/* WhatsApp Card */}
            <div style={{ background: "#0f1223", border: "1px solid rgba(37,211,102,0.25)", borderRadius: 20, padding: "24px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(37,211,102,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" style={{ width: 26, height: 26 }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "white" }}>WhatsApp Support</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Instant response</div>
                </div>
              </div>
              <div style={{ fontSize: 15, color: "#25D366", fontWeight: 700, marginBottom: 14 }}>+880 1711-000000</div>
              <a href="https://wa.me/8801711000000" target="_blank" rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(37,211,102,0.12)", border: "1px solid rgba(37,211,102,0.3)", borderRadius: 9, padding: "10px 20px", color: "#25D366", textDecoration: "none", fontSize: 13, fontWeight: 700 }}>
                Chat Now →
              </a>
            </div>

            {/* Email Card */}
            <div style={{ background: "#0f1223", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 20, padding: "24px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(139,92,246,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>✉️</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "white" }}>Email Us</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Reply within 24 hours</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { email: "info@velqoai.com",    label: "General Inquiries", color: "#a78bfa" },
                  { email: "support@velqoai.com", label: "Customer Support",  color: "#60a5fa" },
                  { email: "admin@velqoai.com",   label: "Business & Admin",  color: "#22d3ee" },
                ].map(e => (
                  <a key={e.email} href={`mailto:${e.email}`}
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 9, padding: "10px 14px", textDecoration: "none" }}>
                    <div>
                      <div style={{ fontSize: 13, color: e.color, fontWeight: 600 }}>{e.email}</div>
                      <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{e.label}</div>
                    </div>
                    <span style={{ color: e.color, fontSize: 16 }}>→</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Office Hours Card */}
            <div style={{ background: "#0f1223", border: "1px solid rgba(139,92,246,0.18)", borderRadius: 20, padding: "24px 22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(139,92,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🕐</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "white" }}>Office Hours</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Bangladesh Standard Time</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 13, color: "#94a3b8" }}>শনি – বৃহস্পতি</span>
                  <span style={{ fontSize: 13, color: "white", fontWeight: 600 }}>৯:00 AM – ১০:00 PM</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ fontSize: 13, color: "#94a3b8" }}>শুক্রবার</span>
                  <span style={{ fontSize: 13, color: "white", fontWeight: 600 }}>২:00 PM – ১০:00 PM</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22d3ee", display: "inline-block", flexShrink: 0 }}></span>
                  <span style={{ fontSize: 12, color: "#22d3ee", fontWeight: 600 }}>Response time: Within 24 hours</span>
                </div>
              </div>
            </div>

            {/* Social Links Card */}
            <div style={{ background: "#0f1223", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 20, padding: "24px 22px" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "white", marginBottom: 14 }}>Follow Us</div>
              <div style={{ display: "flex", gap: 12 }}>
                {[
                  { label: "Facebook",  href: "https://www.facebook.com/profile.php?id=61590102852634", icon: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" },
                  { label: "Instagram", href: "https://www.instagram.com/velqo.ai_2.0?utm_source=qr&igsh=MWF3NzhnMjJucnAybQ==", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" },
                  { label: "YouTube",   href: "https://youtube.com/@velqoai?si=LrRl1GoJ-Ib7qdev", icon: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
                    style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(139,92,246,0.2)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "rgba(139,92,246,0.1)")}>
                    <img src={s.icon} alt={s.label} style={{ width: 20, height: 20, objectFit: "contain" }} />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

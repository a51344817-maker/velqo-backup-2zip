import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const S: Record<string, React.CSSProperties> = {
  card: { background: "#0f0f1a", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 16, padding: 24, marginBottom: 20 },
  label: { color: "#4ade80", fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 6 },
  input: { width: "100%", background: "rgba(34,197,94,0.05)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 10, padding: "11px 14px", color: "#f0f0ff", fontSize: 14, boxSizing: "border-box", outline: "none" },
  btn: { background: "linear-gradient(135deg,#16a34a,#15803d)", border: "none", borderRadius: 10, padding: "11px 22px", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" },
  badge: { display: "inline-block", padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 700 },
};

const mockLeads = [
  { id: 1, name: "Rahim Ahmed", email: "rahim@example.com", phone: "+8801712345678", score: 92, status: "Hot", source: "Facebook" },
  { id: 2, name: "Nusrat Jahan", email: "nusrat@example.com", phone: "+8801812345678", score: 74, status: "Warm", source: "WhatsApp" },
  { id: 3, name: "Karim Hossain", email: "karim@example.com", phone: "+8801912345678", score: 41, status: "Cold", source: "Landing Page" },
  { id: 4, name: "Fatema Begum", email: "fatema@example.com", phone: "+8801612345678", score: 88, status: "Hot", source: "Instagram" },
  { id: 5, name: "Salim Khan", email: "salim@example.com", phone: "+8801512345678", score: 55, status: "Warm", source: "Email" },
];

const statusColor: Record<string, string> = { Hot: "rgba(239,68,68,0.15)", Warm: "rgba(245,158,11,0.15)", Cold: "rgba(96,165,250,0.15)" };
const statusText: Record<string, string> = { Hot: "#ef4444", Warm: "#f59e0b", Cold: "#60a5fa" };

export default function AILeadGeneratorDashboard({ onBack }: { onBack?: () => void }) {
  const [tab, setTab] = useState<"leads" | "capture" | "followup">("leads");
  const [search, setSearch] = useState("");
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [added, setAdded] = useState(false);

  const filtered = mockLeads.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdded(true);
    setFormName(""); setFormEmail(""); setFormPhone("");
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <DashboardLayout title="AI Lead Generator">
      <div style={{ padding: "24px 28px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
          {onBack && <button onClick={onBack} style={{ background: "none", border: "none", color: "#4ade80", fontSize: 20, cursor: "pointer" }}>←</button>}
          <div>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#fff" }}>🎯 AI Lead Generator</h1>
            <p style={{ margin: "4px 0 0", color: "#4a4a7a", fontSize: 13 }}>Lead collect, score & automated follow-up</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
          {[
            { label: "Total Leads",      value: "247",   icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", color: "#22c55e" },
            { label: "Hot Leads",        value: "38",    icon: "https://cdn-icons-png.flaticon.com/512/785/785116.png",   color: "#ef4444" },
            { label: "Conversion Rate",  value: "18.4%", icon: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png", color: "#a855f7" },
            { label: "Avg Score",        value: "70",    icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png", color: "#f59e0b" },
          ].map(s => (
            <div key={s.label} style={{ ...S.card, marginBottom: 0, textAlign: "center" }}>
              <img src={s.icon} alt={s.label} style={{ width: 36, height: 36, objectFit: "contain", marginBottom: 8, filter: `drop-shadow(0 0 8px ${s.color})` }} />
              <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ color: "#6060a0", fontSize: 12, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {(["leads", "capture", "followup"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: tab === t ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.04)",
              color: tab === t ? "#4ade80" : "#6060a0",
              borderBottom: tab === t ? "2px solid #22c55e" : "2px solid transparent",
            }}>
              {t === "leads" ? "📋 All Leads" : t === "capture" ? "➕ Add Lead" : "📧 Follow-Up"}
            </button>
          ))}
        </div>

        {tab === "leads" && (
          <div style={S.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0, color: "#fff", fontSize: 16 }}>Lead Database</h3>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search leads..." style={{ ...S.input, width: 220 }} />
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(34,197,94,0.1)" }}>
                    {["Name", "Email", "Phone", "Score", "Status", "Source"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: "#4a4a7a", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(l => (
                    <tr key={l.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "12px", color: "#f0f0ff", fontSize: 14, fontWeight: 600 }}>{l.name}</td>
                      <td style={{ padding: "12px", color: "#8080b0", fontSize: 13 }}>{l.email}</td>
                      <td style={{ padding: "12px", color: "#8080b0", fontSize: 13 }}>{l.phone}</td>
                      <td style={{ padding: "12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
                            <div style={{ height: "100%", width: `${l.score}%`, background: l.score > 75 ? "#22c55e" : l.score > 50 ? "#f59e0b" : "#60a5fa", borderRadius: 2 }} />
                          </div>
                          <span style={{ color: "#f0f0ff", fontSize: 12, fontWeight: 700, minWidth: 24 }}>{l.score}</span>
                        </div>
                      </td>
                      <td style={{ padding: "12px" }}>
                        <span style={{ ...S.badge, background: statusColor[l.status], color: statusText[l.status] }}>{l.status}</span>
                      </td>
                      <td style={{ padding: "12px", color: "#8080b0", fontSize: 13 }}>{l.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "capture" && (
          <div style={S.card}>
            <h3 style={{ margin: "0 0 20px", color: "#fff", fontSize: 16 }}>Add New Lead</h3>
            {added && <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 8, padding: "10px 14px", color: "#4ade80", fontSize: 13, marginBottom: 16 }}>✅ Lead added successfully!</div>}
            <form onSubmit={handleAdd}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div><label style={S.label}>Full Name</label><input style={S.input} value={formName} onChange={e => setFormName(e.target.value)} placeholder="Rahim Ahmed" required /></div>
                <div><label style={S.label}>Phone</label><input style={S.input} value={formPhone} onChange={e => setFormPhone(e.target.value)} placeholder="+880 1XXX-XXXXXX" /></div>
              </div>
              <div style={{ marginBottom: 20 }}><label style={S.label}>Email</label><input style={S.input} type="email" value={formEmail} onChange={e => setFormEmail(e.target.value)} placeholder="lead@example.com" required /></div>
              <button type="submit" style={S.btn}>➕ Add Lead</button>
            </form>
          </div>
        )}

        {tab === "followup" && (
          <div style={S.card}>
            <h3 style={{ margin: "0 0 20px", color: "#fff", fontSize: 16 }}>Automated Follow-Up Sequences</h3>
            {[
              { name: "Hot Lead — Immediate", delay: "0 min", msg: "সালাম! আপনার আগ্রহের জন্য ধন্যবাদ। আমরা এখনই যোগাযোগ করব।", active: true },
              { name: "Warm Lead — Day 1", delay: "24 hrs", msg: "হ্যালো! আপনার জন্য একটি বিশেষ অফার আছে। কি বলবেন?", active: true },
              { name: "Cold Lead — Day 3", delay: "72 hrs", msg: "আমাদের সেবা সম্পর্কে আরো জানতে চান? আমরা সাহায্য করতে প্রস্তুত।", active: false },
            ].map((seq, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 16, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, marginBottom: 4 }}>{seq.name}</div>
                  <div style={{ color: "#6060a0", fontSize: 12, marginBottom: 8 }}>Delay: {seq.delay}</div>
                  <div style={{ color: "#8080b0", fontSize: 13, fontStyle: "italic" }}>"{seq.msg}"</div>
                </div>
                <span style={{ ...S.badge, background: seq.active ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.06)", color: seq.active ? "#4ade80" : "#6060a0" }}>
                  {seq.active ? "Active" : "Paused"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

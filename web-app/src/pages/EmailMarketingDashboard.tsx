import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const tabs = ["Overview", "Create Campaign", "Email Templates", "Subscriber List", "Auto Sequence", "Analytics"];

const mockCampaigns = [
  { title: "Eid Sale 2025", sent: "12,400", openRate: "34%", status: "Sent" },
  { title: "New Product Launch", sent: "8,200", openRate: "28%", status: "Sent" },
  { title: "Weekly Newsletter", sent: "0", openRate: "-", status: "Scheduled" },
];

const mockSubscribers = [
  { name: "Rahim Khan", email: "rahim@gmail.com", status: "Active", date: "May 20" },
  { name: "Sumaiya Akter", email: "sumaiya@gmail.com", status: "Active", date: "May 18" },
  { name: "Tanvir Ahmed", email: "tanvir@gmail.com", status: "Unsubscribed", date: "May 10" },
];

const templates = [
  { name: "Sale Announcement", icon: "https://cdn-icons-png.flaticon.com/512/2331/2331717.png", color: "#22c55e" },
  { name: "Welcome Email",     icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png", color: "#3b82f6" },
  { name: "Newsletter",        icon: "https://cdn-icons-png.flaticon.com/512/561/561127.png",   color: "#f59e0b" },
  { name: "Product Launch",    icon: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png", color: "#ec4899" },
  { name: "Follow Up",         icon: "https://cdn-icons-png.flaticon.com/512/3119/3119338.png", color: "#a78bfa" },
  { name: "Thank You",         icon: "https://cdn-icons-png.flaticon.com/512/1077/1077114.png", color: "#ef4444" },
];

export default function EmailMarketingDashboard({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [subject, setSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSmtpModal, setShowSmtpModal] = useState(false);
  const [smtpHost, setSmtpHost] = useState("");
  const [smtpPort, setSmtpPort] = useState("587");
  const [smtpEmail, setSmtpEmail] = useState("");
  const [smtpPassword, setSmtpPassword] = useState("");
  const [smtpSaved, setSmtpSaved] = useState(false);

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    tabBar: { display: "flex", gap: "4px", padding: "16px 24px", borderBottom: "1px solid #1e2340", overflowX: "auto" as "auto" },
    content: { padding: "24px" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
    input: { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box" },
    textarea: { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box", resize: "vertical" as "vertical" },
    btn: { background: "linear-gradient(135deg,#f59e0b,#ef4444)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontWeight: "700", fontSize: "14px", cursor: "pointer", width: "100%" },
    label: { color: "#9ca3af", fontSize: "13px", display: "block", marginBottom: "6px" },
  };

  const generateEmail = async () => {
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 1200));
    setEmailBody(`Dear Valued Customer,\n\nWe hope you're doing great! 🎉\n\n${subject ? `We're excited to share our latest update about: ${subject}` : "We have something special just for you!"}\n\nHere's what you need to know:\n✅ Exclusive offer just for our subscribers\n✅ Limited time — don't miss out!\n✅ Easy to claim — just reply to this email\n\nThank you for being part of our community.\n\nBest regards,\nVelqo AI 2.0 Team\n\n---\nUnsubscribe | View in browser`);
    setIsGenerating(false);
  };

  const handleSmtpSave = () => {
    setSmtpSaved(true);
    setTimeout(() => { setSmtpSaved(false); setShowSmtpModal(false); }, 1200);
  };

  return (
    <DashboardLayout title="Email Marketing">
      {/* SMTP Modal */}
      {showSmtpModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
          onClick={e => { if (e.target === e.currentTarget) setShowSmtpModal(false); }}>
          <div style={{ background: "#0f1223", border: "1px solid #f59e0b44", borderRadius: "16px", padding: "28px", width: "100%", maxWidth: "440px", boxShadow: "0 24px 60px rgba(0,0,0,0.7)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "24px" }}>📧</span>
                <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>SMTP Settings</h2>
              </div>
              <button onClick={() => setShowSmtpModal(false)} style={{ background: "#1a1f35", border: "1px solid #1e2340", color: "#9ca3af", borderRadius: "8px", padding: "6px 12px", cursor: "pointer", fontSize: "14px" }}>✕</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={S.label}>SMTP Host</label>
                <input value={smtpHost} onChange={e => setSmtpHost(e.target.value)} placeholder="e.g. smtp.gmail.com" style={S.input} />
              </div>
              <div>
                <label style={S.label}>Port</label>
                <input value={smtpPort} onChange={e => setSmtpPort(e.target.value)} placeholder="587" style={S.input} />
              </div>
              <div>
                <label style={S.label}>Email Address</label>
                <input value={smtpEmail} onChange={e => setSmtpEmail(e.target.value)} placeholder="your@email.com" style={S.input} />
              </div>
              <div>
                <label style={S.label}>Password / App Password</label>
                <input type="password" value={smtpPassword} onChange={e => setSmtpPassword(e.target.value)} placeholder="••••••••••••" style={S.input} />
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
                <button onClick={() => setShowSmtpModal(false)} style={{ flex: 1, background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", cursor: "pointer", fontSize: "14px", fontWeight: "600" }}>বাতিল</button>
                <button onClick={handleSmtpSave} style={{ flex: 2, background: smtpSaved ? "linear-gradient(135deg,#22c55e,#16a34a)" : "linear-gradient(135deg,#f59e0b,#ef4444)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px", cursor: "pointer", fontSize: "14px", fontWeight: "700", transition: "background 0.3s" }}>
                  {smtpSaved ? "✅ সংরক্ষিত হয়েছে!" : "💾 Save Settings"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Connect button */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "8px" }}>
        <button onClick={() => setShowSmtpModal(true)} style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", padding: "8px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", border: "none", color: "#fff", cursor: "pointer" }}>
          🔗 Connect Email Provider
        </button>
      </div>

      {/* Tabs */}
      <div style={S.tabBar}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "8px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap",
            background: activeTab === tab ? "linear-gradient(135deg,#f59e0b,#ef4444)" : "#1a1f35", color: "#fff",
          }}>{tab}</button>
        ))}
      </div>

      <div style={S.content}>

        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "24px" }}>
              {[
                { label: "Total Subscribers", value: "24.5K", icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png", color: "#22c55e"  },
                { label: "Emails Sent",        value: "186K",  icon: "https://cdn-icons-png.flaticon.com/512/561/561127.png",   color: "#f59e0b"  },
                { label: "Avg Open Rate",      value: "31%",   icon: "https://cdn-icons-png.flaticon.com/512/709/709612.png",   color: "#06b6d4"  },
                { label: "Click Rate",         value: "8.4%",  icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png", color: "#a855f7"  },
              ].map(s => (
                <div key={s.label} style={S.card}>
                  <img src={s.icon} alt={s.label} style={{ width: 36, height: 36, objectFit: "contain", marginBottom: "8px", filter: `drop-shadow(0 0 8px ${s.color})` }} />
                  <div style={{ fontSize: "24px", fontWeight: "800", color: "#f59e0b" }}>{s.value}</div>
                  <div style={{ color: "#9ca3af", fontSize: "13px" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={{ margin: "0 0 16px", color: "#f59e0b" }}>📊 Recent Campaigns</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 100px 100px", gap: "0", padding: "10px 0", borderBottom: "1px solid #1e2340", color: "#9ca3af", fontSize: "13px", fontWeight: "600" }}>
                <span>Campaign</span><span>Sent</span><span>Open Rate</span><span>Status</span>
              </div>
              {mockCampaigns.map((c, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 100px 100px 100px", padding: "14px 0", borderBottom: i < mockCampaigns.length - 1 ? "1px solid #1e2340" : "none", alignItems: "center" }}>
                  <span style={{ fontWeight: "600" }}>{c.title}</span>
                  <span style={{ color: "#9ca3af" }}>{c.sent}</span>
                  <span style={{ color: "#22c55e" }}>{c.openRate}</span>
                  <span style={{ background: c.status === "Sent" ? "#052e16" : "#1a1a2e", color: c.status === "Sent" ? "#22c55e" : "#a78bfa", padding: "3px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "600", display: "inline-block" }}>{c.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CREATE CAMPAIGN */}
        {activeTab === "Create Campaign" && (
          <div style={{ maxWidth: "680px" }}>
            <h2 style={{ marginBottom: "24px" }}>📧 Create Email Campaign</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div><label style={S.label}>Campaign Name</label><input placeholder="e.g. Eid Sale 2025" style={S.input} /></div>
              <div><label style={S.label}>Email Subject</label><input value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g. 🎉 Special Offer Just For You!" style={S.input} /></div>
              <div>
                <label style={S.label}>Email Body</label>
                <textarea value={emailBody} onChange={e => setEmailBody(e.target.value)} rows={8} placeholder="Write your email content here..." style={S.textarea} />
              </div>
              <button onClick={generateEmail} style={{ background: "#1a1f35", color: "#f59e0b", border: "1px solid #f59e0b44", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
                {isGenerating ? "⏳ Generating..." : "✨ Generate with AI"}
              </button>
              <div><label style={S.label}>Schedule Date & Time</label><input type="datetime-local" value={scheduleDate} onChange={e => setScheduleDate(e.target.value)} style={S.input} /></div>
              <div><label style={S.label}>Send To</label>
                <div style={{ display: "flex", gap: "8px" }}>
                  {["All Subscribers", "Active Only", "New Subscribers"].map(g => (
                    <button key={g} style={{ background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", cursor: "pointer" }}>{g}</button>
                  ))}
                </div>
              </div>
              <button style={S.btn}>🚀 Schedule Campaign</button>
            </div>
          </div>
        )}

        {/* EMAIL TEMPLATES */}
        {activeTab === "Email Templates" && (
          <div>
            <h2 style={{ marginBottom: "24px" }}>📋 Email Templates</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
              {templates.map((t, i) => (
                <div key={i} style={{ ...S.card, textAlign: "center", cursor: "pointer" }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.border = `1px solid ${t.color}66`}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.border = "1px solid #1e2340"}>
                  <div style={{ fontSize: "40px", marginBottom: "12px", filter: `drop-shadow(0 0 10px ${t.color})` }}>{t.icon}</div>
                  <div style={{ fontWeight: "700", fontSize: "16px", marginBottom: "8px" }}>{t.name}</div>
                  <button style={{ background: `${t.color}22`, color: t.color, border: `1px solid ${t.color}44`, borderRadius: "6px", padding: "6px 16px", fontSize: "13px", cursor: "pointer" }}>Use Template</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUBSCRIBER LIST */}
        {activeTab === "Subscriber List" && (
          <div>
            <h2 style={{ marginBottom: "16px" }}>👥 Subscriber List</h2>
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              <input placeholder="Search subscribers..." style={{ ...S.input, flex: 1 }} />
              <button style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 20px", fontWeight: "600", cursor: "pointer" }}>+ Add Subscriber</button>
            </div>
            {mockSubscribers.map((s, i) => (
              <div key={i} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: "600" }}>{s.name}</div>
                  <div style={{ color: "#9ca3af", fontSize: "13px" }}>{s.email} • Added {s.date}</div>
                </div>
                <div style={{ background: s.status === "Active" ? "#052e16" : "#2d0a0a", color: s.status === "Active" ? "#22c55e" : "#ef4444", padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                  {s.status}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AUTO SEQUENCE */}
        {activeTab === "Auto Sequence" && (
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{ marginBottom: "24px" }}>🔄 Auto Email Sequence</h2>
            {[
              { step: "1", title: "Welcome Email",      delay: "Immediately",  icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png" },
              { step: "2", title: "Introduction Email", delay: "After 1 day",   icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png" },
              { step: "3", title: "Value Email",        delay: "After 3 days",  icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png" },
              { step: "4", title: "Offer Email",        delay: "After 7 days",  icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png" },
            ].map((seq, i) => (
              <div key={i} style={{ display: "flex", gap: "16px", marginBottom: "12px", alignItems: "center" }}>
                <div style={{ width: "40px", height: "40px", background: "linear-gradient(135deg,#f59e0b,#ef4444)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "16px", flexShrink: 0 }}>{seq.step}</div>
                <div style={{ ...S.card, flex: 1, marginBottom: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: "600", display: "flex", alignItems: "center", gap: 6 }}><img src={seq.icon} alt="" style={{ width: 16, height: 16, filter: "drop-shadow(0 0 4px #f59e0b)" }} />{seq.title}</div>
                    <div style={{ color: "#9ca3af", fontSize: "13px" }}>{seq.delay}</div>
                  </div>
                  <button style={{ background: "#1a1f35", color: "#f59e0b", border: "1px solid #f59e0b33", borderRadius: "6px", padding: "6px 14px", fontSize: "12px", cursor: "pointer" }}>Edit</button>
                </div>
              </div>
            ))}
            <button style={{ ...S.btn, marginTop: "12px" }}>+ Add New Step</button>
          </div>
        )}

        {/* ANALYTICS */}
        {activeTab === "Analytics" && (
          <div>
            <h2 style={{ marginBottom: "24px" }}>📊 Email Analytics</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "16px" }}>
              {[
                { title: "Emails Sent This Week", value: "18,400", change: "+12%", color: "#f59e0b" },
                { title: "Open Rate", value: "31.4%", change: "+3%", color: "#22c55e" },
                { title: "Click Rate", value: "8.4%", change: "+1.2%", color: "#3b82f6" },
                { title: "New Subscribers", value: "840", change: "+24%", color: "#a78bfa" },
              ].map((item, i) => (
                <div key={i} style={{ ...S.card }}>
                  <div style={{ color: "#9ca3af", fontSize: "13px", marginBottom: "8px" }}>{item.title}</div>
                  <div style={{ fontSize: "32px", fontWeight: "800", color: item.color }}>{item.value}</div>
                  <div style={{ color: "#22c55e", fontSize: "13px", marginTop: "4px" }}>↑ {item.change} this week</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

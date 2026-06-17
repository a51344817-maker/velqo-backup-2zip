import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const tabs = ["Overview", "Bot Setup", "Auto Reply", "Broadcast", "Channel Manager", "Analytics"];

const mockStats = [
  { label: "Total Members", value: "12.4K", icon: "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg", color: "#06b6d4" },
  { label: "Messages Sent", value: "48.2K", icon: "https://cdn-icons-png.flaticon.com/512/2462/2462719.png", color: "#7c3aed" },
  { label: "Auto Replies", value: "3,840", icon: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png", color: "#22c55e" },
  { label: "Active Bots", value: "3", icon: "https://cdn-icons-png.flaticon.com/512/2593/2593501.png", color: "#f59e0b" },
];

const mockReplies = [
  { keyword: "price", reply: "আমাদের pricing এর জন্য /pricing লিখুন অথবা velqo.ai ভিজিট করুন!", active: true },
  { keyword: "help", reply: "আমি আপনাকে সাহায্য করতে পারি! কী জানতে চান?", active: true },
  { keyword: "hello", reply: "স্বাগতম! 👋 Velqo AI তে আপনাকে স্বাগত জানাই।", active: false },
];

const mockBroadcasts = [
  { title: "Eid Sale Announcement", sent: "12,400", date: "May 20", status: "Sent" },
  { title: "New Feature Launch", sent: "11,200", date: "May 18", status: "Sent" },
  { title: "Weekly Newsletter", sent: "0", date: "May 28", status: "Scheduled" },
];

export default function TelegramDashboard({ onBack: _onBack }: { onBack?: () => void }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [botToken, setBotToken] = useState("");
  const [botConnected, setBotConnected] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [replyText, setReplyText] = useState("");
  const [broadcastMsg, setBroadcastMsg] = useState("");
  const [replies, setReplies] = useState(mockReplies);
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(true);

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    tabBar: { display: "flex", gap: "4px", padding: "16px 24px", borderBottom: "1px solid #1e2340", overflowX: "auto" as "auto" },
    content: { padding: "24px" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
    input: { width: "100%", background: "#0a0d1a", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box" },
    textarea: { width: "100%", background: "#0a0d1a", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box", resize: "vertical" as "vertical" },
    btn: { background: "linear-gradient(135deg,#06b6d4,#7c3aed)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontWeight: "700", fontSize: "14px", cursor: "pointer" },
    label: { color: "#9ca3af", fontSize: "13px", display: "block", marginBottom: "6px" },
  };

  const addReply = () => {
    if (!keyword || !replyText) return;
    setReplies([{ keyword, reply: replyText, active: true }, ...replies]);
    setKeyword("");
    setReplyText("");
  };

  return (
    <DashboardLayout title="Telegram Automation">
      {/* Tabs */}
      <div style={S.tabBar}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "8px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap",
            background: activeTab === tab ? "linear-gradient(135deg,#06b6d4,#7c3aed)" : "#1a1f35", color: "#fff",
          }}>{tab}</button>
        ))}
      </div>

      <div style={S.content}>

        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "24px" }}>
              {mockStats.map(s => (
                <div key={s.label} style={S.card}>
                  <img src={s.icon} alt={s.label} style={{ width: "32px", height: "32px", objectFit: "contain", filter: `drop-shadow(0 0 8px ${s.color})`, marginBottom: "8px" }} />
                  <div style={{ fontSize: "28px", fontWeight: "800", color: s.color }}>{s.value}</div>
                  <div style={{ color: "#9ca3af", fontSize: "13px" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#0a1628", border: "1px solid #06b6d444", borderRadius: "12px", padding: "16px", marginBottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ color: "#06b6d4", fontWeight: "700", marginBottom: "4px" }}>🤖 Telegram Bot API</div>
                <div style={{ color: "#9ca3af", fontSize: "13px" }}>Bot Setup ট্যাবে গিয়ে Bot Token বসান — সব ফিচার live কাজ করবে</div>
              </div>
              <button onClick={() => setActiveTab("Bot Setup")} style={{ ...S.btn, padding: "8px 16px", fontSize: "13px" }}>Setup Now →</button>
            </div>

            <div style={S.card}>
              <h3 style={{ margin: "0 0 16px", color: "#06b6d4" }}>📅 Recent Broadcasts</h3>
              {mockBroadcasts.map((b, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < mockBroadcasts.length - 1 ? "1px solid #1e2340" : "none" }}>
                  <div>
                    <div style={{ fontWeight: "600" }}>{b.title}</div>
                    <div style={{ color: "#9ca3af", fontSize: "12px" }}>Sent: {b.sent} • {b.date}</div>
                  </div>
                  <div style={{ background: b.status === "Sent" ? "#052e16" : "#1a1a2e", color: b.status === "Sent" ? "#22c55e" : "#a78bfa", padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                    {b.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOT SETUP */}
        {activeTab === "Bot Setup" && (
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{ marginBottom: "24px" }}>🤖 Telegram Bot Setup</h2>
            <div style={{ ...S.card, background: "#0a1628", border: "1px solid #06b6d444" }}>
              <h3 style={{ margin: "0 0 16px", color: "#06b6d4" }}>📋 Step by Step Guide</h3>
              {[
                { step: "1", text: "Telegram এ @BotFather কে message করুন", icon: "💬" },
                { step: "2", text: "/newbot command দিন", icon: "🤖" },
                { step: "3", text: "Bot এর নাম ও username দিন", icon: "✏️" },
                { step: "4", text: "BotFather থেকে Token copy করুন", icon: "🔑" },
                { step: "5", text: "নিচে Token paste করুন", icon: "✅" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: i < 4 ? "1px solid #1e234044" : "none" }}>
                  <div style={{ width: "28px", height: "28px", background: "linear-gradient(135deg,#06b6d4,#7c3aed)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "13px", flexShrink: 0 }}>{item.step}</div>
                  <span style={{ fontSize: "18px" }}>{item.icon}</span>
                  <span style={{ color: "#e2e8f0", fontSize: "14px" }}>{item.text}</span>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <label style={S.label}>🔑 Bot Token</label>
              <input value={botToken} onChange={e => setBotToken(e.target.value)} type="password" placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz" style={{ ...S.input, marginBottom: "12px" }} />
              <label style={S.label}>📢 Channel/Group Username (Optional)</label>
              <input placeholder="@your_channel_name" style={{ ...S.input, marginBottom: "16px" }} />
              <button onClick={() => setBotConnected(true)} style={{ ...S.btn, width: "100%" }}>
                🔗 Connect Bot
              </button>
            </div>
          </div>
        )}

        {/* AUTO REPLY */}
        {activeTab === "Auto Reply" && (
          <div>
            <h2 style={{ marginBottom: "16px" }}>💬 Auto Reply Manager</h2>
            <div style={S.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h3 style={{ margin: 0, color: "#06b6d4" }}>Auto Reply Status</h3>
                <button onClick={() => setAutoReplyEnabled(!autoReplyEnabled)} style={{ background: autoReplyEnabled ? "#052e16" : "#1a1f35", color: autoReplyEnabled ? "#22c55e" : "#9ca3af", border: "none", borderRadius: "8px", padding: "8px 20px", fontWeight: "700", cursor: "pointer" }}>
                  {autoReplyEnabled ? "✅ Enabled" : "⭕ Disabled"}
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                <div>
                  <label style={S.label}>Keyword</label>
                  <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="e.g. price, help, hello" style={S.input} />
                </div>
                <div>
                  <label style={S.label}>Auto Reply Message</label>
                  <input value={replyText} onChange={e => setReplyText(e.target.value)} placeholder="Reply message..." style={S.input} />
                </div>
              </div>
              <button onClick={addReply} style={{ ...S.btn, padding: "10px 20px" }}>➕ Add Auto Reply</button>
            </div>
            {replies.map((r, i) => (
              <div key={i} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ background: "#06b6d422", color: "#06b6d4", padding: "2px 10px", borderRadius: "6px", fontSize: "13px", fontWeight: "700" }}>/{r.keyword}</span>
                  </div>
                  <div style={{ color: "#9ca3af", fontSize: "13px" }}>{r.reply}</div>
                </div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <div style={{ background: r.active ? "#052e16" : "#1a1f35", color: r.active ? "#22c55e" : "#9ca3af", padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                    {r.active ? "✅ Active" : "⭕ Off"}
                  </div>
                  <button onClick={() => setReplies(replies.filter((_, idx) => idx !== i))} style={{ background: "#2d0a0a", color: "#ef4444", border: "none", borderRadius: "6px", padding: "6px 10px", cursor: "pointer" }}>✕</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BROADCAST */}
        {activeTab === "Broadcast" && (
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{ marginBottom: "24px" }}>📢 Broadcast Message</h2>
            <div style={S.card}>
              <label style={S.label}>Message</label>
              <textarea value={broadcastMsg} onChange={e => setBroadcastMsg(e.target.value)} rows={6} placeholder="সব members কে যে message পাঠাতে চান তা লিখুন..." style={{ ...S.textarea, marginBottom: "16px" }} />
              <div style={{ marginBottom: "16px" }}>
                <label style={S.label}>Send To</label>
                <div style={{ display: "flex", gap: "8px" }}>
                  {["All Members", "Active Only", "New Members"].map(g => (
                    <button key={g} style={{ background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", cursor: "pointer" }}>{g}</button>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: "16px" }}>
                <label style={S.label}>Schedule (Optional)</label>
                <input type="datetime-local" style={S.input} />
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button style={{ ...S.btn, flex: 2 }}>📢 Send Broadcast</button>
                <button style={{ flex: 1, background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", cursor: "pointer" }}>📅 Schedule</button>
              </div>
            </div>
          </div>
        )}

        {/* CHANNEL MANAGER */}
        {activeTab === "Channel Manager" && (
          <div>
            <h2 style={{ marginBottom: "24px" }}>📡 Channel Manager</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "16px" }}>
              {[
                { name: "Velqo AI Official", members: "12,400", type: "Channel", status: "Active" },
                { name: "Velqo AI Support", members: "3,200", type: "Group", status: "Active" },
                { name: "Velqo AI Updates", members: "8,900", type: "Channel", status: "Active" },
              ].map((ch, i) => (
                <div key={i} style={S.card}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" style={{ width: "40px", height: "40px", filter: "drop-shadow(0 0 8px #06b6d4)" }} alt="Telegram" />
                    <div>
                      <div style={{ fontWeight: "700" }}>{ch.name}</div>
                      <div style={{ color: "#9ca3af", fontSize: "12px" }}>{ch.type} • {ch.members} members</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button style={{ flex: 1, background: "linear-gradient(135deg,#06b6d4,#7c3aed)", color: "#fff", border: "none", borderRadius: "6px", padding: "8px", fontSize: "12px", cursor: "pointer", fontWeight: "600" }}>📢 Broadcast</button>
                    <button style={{ flex: 1, background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "6px", padding: "8px", fontSize: "12px", cursor: "pointer" }}>⚙️ Settings</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {activeTab === "Analytics" && (
          <div>
            <h2 style={{ marginBottom: "24px" }}>📊 Analytics</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "16px" }}>
              {[
                { title: "Messages This Week", value: "14,200", change: "+18%", color: "#06b6d4" },
                { title: "New Members", value: "840", change: "+12%", color: "#22c55e" },
                { title: "Auto Replies Sent", value: "3,240", change: "+25%", color: "#a78bfa" },
                { title: "Broadcasts Sent", value: "8", change: "+4", color: "#f59e0b" },
              ].map((item, i) => (
                <div key={i} style={S.card}>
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

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { FreeToolWrapper } from "../components/FreeToolLayout";

const mockLinks = [
  { id: 1, original: "https://velqo.ai/dashboard/whatsapp-automation", short: "vlq.to/wa1", clicks: 234, date: "May 23" },
  { id: 2, original: "https://velqo.ai/features/ai-chatbot", short: "vlq.to/ch2", clicks: 187, date: "May 22" },
  { id: 3, original: "https://facebook.com/velqoai2", short: "vlq.to/fb3", clicks: 95, date: "May 21" },
];

export default function LinkShortener({ onBack }: { onBack: () => void }) {
  const { user } = useAuth();
  const [url, setUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [links, setLinks] = useState(mockLinks);
  const [shortened, setShortened] = useState("");
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("Shorten");

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    tabBar: { display: "flex", gap: "4px", padding: "16px 24px", borderBottom: "1px solid #1e2340" },
    content: { padding: "24px", maxWidth: "700px" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
    input: { width: "100%", background: "#0a0d1a", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box" },
    btn: { background: "linear-gradient(135deg,#06b6d4,#7c3aed)", color: "#fff", border: "none", borderRadius: "8px", padding: "14px", fontWeight: "700", fontSize: "15px", cursor: "pointer", width: "100%" },
    label: { color: "#9ca3af", fontSize: "13px", display: "block", marginBottom: "8px" },
  };

  const shortenLink = () => {
    if (!url.trim()) return;
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    const alias = customAlias || Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    const short = `vlq.to/${alias}`;
    setShortened(short);
    setLinks([{ id: links.length + 1, original: url, short, clicks: 0, date: "Today" }, ...links]);
  };

  const copy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <FreeToolWrapper user={user} title="Link Shortener" onBack={onBack}>
      <div style={S.tabBar}>
        {["Shorten", "My Links", "Analytics"].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "8px 18px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", background: activeTab === tab ? "linear-gradient(135deg,#06b6d4,#7c3aed)" : "#1a1f35", color: "#fff" }}>{tab}</button>
        ))}
      </div>
      <div style={S.content}>
        {activeTab === "Shorten" && (
          <div>
            <div style={S.card}>
              <label style={S.label}>Long URL</label>
              <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://your-long-url.com/very/long/path" style={{ ...S.input, marginBottom: "12px" }} />
              <label style={S.label}>Custom Alias (Optional)</label>
              <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ color: "#06b6d4", fontWeight: "600", whiteSpace: "nowrap" as "nowrap" }}>vlq.to/</span>
                <input value={customAlias} onChange={e => setCustomAlias(e.target.value)} placeholder="my-link" style={{ ...S.input, flex: 1 }} />
              </div>
              <button onClick={shortenLink} style={S.btn}>✂️ Shorten Link</button>
            </div>
            {shortened && (
              <div style={{ ...S.card, background: "#052e16", border: "1px solid #22c55e44" }}>
                <div style={{ color: "#22c55e", fontWeight: "700", marginBottom: "12px" }}>✅ Link Shortened!</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#06b6d4", fontWeight: "700", fontSize: "18px" }}>{shortened}</span>
                  <button onClick={() => copy(shortened)} style={{ background: copied ? "#052e16" : "#1a1f35", color: copied ? "#22c55e" : "#06b6d4", border: "1px solid #06b6d433", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontWeight: "600" }}>
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {activeTab === "My Links" && (
          <div>
            <h2 style={{ marginBottom: "16px" }}>🔗 My Links</h2>
            {links.map((link, i) => (
              <div key={i} style={S.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#06b6d4", fontWeight: "700", fontSize: "16px", marginBottom: "4px" }}>{link.short}</div>
                    <div style={{ color: "#9ca3af", fontSize: "12px", marginBottom: "8px", wordBreak: "break-all" as "break-all" }}>{link.original.substring(0, 50)}...</div>
                    <div style={{ color: "#9ca3af", fontSize: "12px" }}>📅 {link.date} • 👆 {link.clicks} clicks</div>
                  </div>
                  <button onClick={() => copy(link.short)} style={{ background: "#1a1f35", color: "#06b6d4", border: "1px solid #06b6d433", borderRadius: "6px", padding: "6px 12px", cursor: "pointer", fontSize: "12px", marginLeft: "10px" }}>Copy</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === "Analytics" && (
          <div>
            <h2 style={{ marginBottom: "24px" }}>📊 Link Analytics</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "24px" }}>
              {[
                { label: "Total Links", value: links.length.toString(), color: "#06b6d4" },
                { label: "Total Clicks", value: links.reduce((a, b) => a + b.clicks, 0).toString(), color: "#22c55e" },
                { label: "Avg Clicks", value: Math.round(links.reduce((a, b) => a + b.clicks, 0) / links.length).toString(), color: "#a78bfa" },
              ].map(s => (
                <div key={s.label} style={S.card}>
                  <div style={{ fontSize: "28px", fontWeight: "800", color: s.color }}>{s.value}</div>
                  <div style={{ color: "#9ca3af", fontSize: "13px" }}>{s.label}</div>
                </div>
              ))}
            </div>
            {links.map((link, i) => (
              <div key={i} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#06b6d4", fontWeight: "600" }}>{link.short}</div>
                  <div style={{ color: "#9ca3af", fontSize: "12px" }}>{link.date}</div>
                </div>
                <div style={{ fontWeight: "800", color: "#22c55e", fontSize: "20px" }}>{link.clicks} clicks</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </FreeToolWrapper>
  );
}

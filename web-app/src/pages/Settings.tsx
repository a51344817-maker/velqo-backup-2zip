import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <button onClick={copy} style={{ background: copied ? "rgba(34,197,94,0.15)" : "rgba(139,92,246,0.12)", border: `1px solid ${copied ? "rgba(34,197,94,0.4)" : "rgba(139,92,246,0.25)"}`, color: copied ? "#22c55e" : "#a78bfa", padding: "7px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s", whiteSpace: "nowrap", flexShrink: 0 }}>
      {copied ? "✓ Copied!" : "📋 Copy"}
    </button>
  );
}

function UrlBox({ url, label }: { url: string; label: string }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6, fontWeight: 600 }}>{label}</div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <code style={{ flex: 1, background: "rgba(0,0,0,0.35)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 10, padding: "12px 16px", color: "#a78bfa", fontSize: 13, wordBreak: "break-all", fontFamily: "'Courier New', monospace" }}>
          {url}
        </code>
        <CopyBtn text={url} />
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const origin = window.location.origin.replace("5000", "8080");
  const prodDomain = window.location.hostname.includes("replit")
    ? window.location.origin
    : `${window.location.origin.replace(/:\d+$/, "")}`;

  const apiBase = window.location.hostname === "localhost"
    ? `http://localhost:8080`
    : prodDomain;

  const fbWebhook = `${apiBase}/api/facebook/webhook`;
  const igWebhook = `${apiBase}/api/instagram/webhook`;

  const [tab, setTab] = useState<"webhooks" | "manychat" | "about">("webhooks");

  return (
    <DashboardLayout title="Settings">
      <div style={{ maxWidth: 780 }}>
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ color: "white", fontWeight: 800, fontSize: 22, margin: 0 }}>Settings</h2>
          <p style={{ color: "#6060a0", fontSize: 14, marginTop: 6 }}>Integration, webhook এবং platform configuration</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28, borderBottom: "1px solid rgba(139,92,246,0.15)", paddingBottom: 0 }}>
          {[{ k: "webhooks", l: "🔗 Webhook URLs" }, { k: "manychat", l: "📱 ManyChat Setup" }, { k: "about", l: "ℹ️ About" }].map(t => (
            <button key={t.k} onClick={() => setTab(t.k as any)} style={{ background: "transparent", border: "none", borderBottom: `2px solid ${tab === t.k ? "#8b5cf6" : "transparent"}`, color: tab === t.k ? "#a78bfa" : "#6060a0", padding: "10px 20px", cursor: "pointer", fontSize: 14, fontWeight: 600, marginBottom: -1, transition: "all 0.2s" }}>
              {t.l}
            </button>
          ))}
        </div>

        {tab === "webhooks" && (
          <div>
            {/* Facebook Webhook */}
            <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(24,119,242,0.25)", borderRadius: 16, padding: 28, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="FB" style={{ width: 28, height: 28 }} />
                <div>
                  <div style={{ fontWeight: 700, color: "white", fontSize: 16 }}>Facebook Webhook</div>
                  <div style={{ fontSize: 12, color: "#6060a0" }}>ManyChat বা Meta Developer Console এ দিন</div>
                </div>
                <span style={{ marginLeft: "auto", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", color: "#22c55e", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 8 }}>✅ Active</span>
              </div>
              <UrlBox url={fbWebhook} label="Webhook URL" />
              <UrlBox url="velqo_secret_2024" label="Verify Token" />
              <div style={{ background: "rgba(24,119,242,0.06)", border: "1px solid rgba(24,119,242,0.15)", borderRadius: 10, padding: 14, marginTop: 8 }}>
                <div style={{ fontSize: 12, color: "#60a5fa", fontWeight: 600, marginBottom: 6 }}>📋 Meta Developer Console Setup Steps:</div>
                <ol style={{ color: "#6080a0", fontSize: 12, margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>
                  <li>developers.facebook.com → আপনার App খুলুন</li>
                  <li>Webhooks → Add Subscription → Messages</li>
                  <li>Webhook URL ও Verify Token উপরে থেকে paste করুন</li>
                  <li>Verify and Save</li>
                </ol>
              </div>
            </div>

            {/* Instagram Webhook */}
            <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(225,48,108,0.25)", borderRadius: 16, padding: 28, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="IG" style={{ width: 28, height: 28 }} />
                <div>
                  <div style={{ fontWeight: 700, color: "white", fontSize: 16 }}>Instagram Webhook</div>
                  <div style={{ fontSize: 12, color: "#6060a0" }}>ManyChat বা Meta Developer Console এ দিন</div>
                </div>
                <span style={{ marginLeft: "auto", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", color: "#22c55e", fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 8 }}>✅ Active</span>
              </div>
              <UrlBox url={igWebhook} label="Webhook URL" />
              <UrlBox url="velqo_secret_2024" label="Verify Token" />
              <div style={{ background: "rgba(225,48,108,0.06)", border: "1px solid rgba(225,48,108,0.15)", borderRadius: 10, padding: 14, marginTop: 8 }}>
                <div style={{ fontSize: 12, color: "#f472b6", fontWeight: 600, marginBottom: 6 }}>📋 Instagram Webhook Setup Steps:</div>
                <ol style={{ color: "#6080a0", fontSize: 12, margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>
                  <li>ManyChat → Settings → Advanced → Custom webhooks</li>
                  <li>অথবা Meta Console → Instagram Basic Display API</li>
                  <li>Webhook URL ও Verify Token paste করুন</li>
                  <li>messages ও messaging_postbacks subscribe করুন</li>
                </ol>
              </div>
            </div>

            {/* Token info */}
            <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 12, padding: 16 }}>
              <div style={{ fontSize: 13, color: "#f59e0b", fontWeight: 600, marginBottom: 4 }}>⚠️ Verify Token পরিবর্তন করতে:</div>
              <div style={{ fontSize: 13, color: "#6080a0" }}>Replit Secrets → <code style={{ color: "#a78bfa" }}>WEBHOOK_VERIFY_TOKEN</code> → নতুন value দিন → Backend restart করুন</div>
            </div>
          </div>
        )}

        {tab === "manychat" && (
          <div>
            <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 16, padding: 28, marginBottom: 20 }}>
              <div style={{ fontWeight: 700, color: "white", fontSize: 16, marginBottom: 20 }}>ManyChat API Key পাওয়ার পদ্ধতি</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { step: "1", title: "ManyChat Account খুলুন", desc: "manychat.com এ আপনার account এ login করুন", color: "#1877F2" },
                  { step: "2", title: "Settings এ যান", desc: "Left sidebar থেকে Settings → Account → API", color: "#7c3aed" },
                  { step: "3", title: "API Token Copy করুন", desc: "\"Generate new token\" বা existing token copy করুন", color: "#25D366" },
                  { step: "4", title: "Dashboard এ Paste করুন", desc: "Facebook বা Instagram dashboard এ API Key input box এ paste করুন", color: "#E1306C" },
                ].map(s => (
                  <div key={s.step} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${s.color}20`, border: `1px solid ${s.color}44`, color: s.color, fontSize: 14, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.step}</div>
                    <div>
                      <div style={{ color: "white", fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                      <div style={{ color: "#6060a0", fontSize: 13 }}>{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "rgba(37,211,102,0.06)", border: "1px solid rgba(37,211,102,0.2)", borderRadius: 16, padding: 24 }}>
              <div style={{ fontWeight: 700, color: "#25D366", fontSize: 15, marginBottom: 12 }}>💡 WhatsApp Connection</div>
              <div style={{ color: "#6080a0", fontSize: 13, lineHeight: 1.8 }}>
                WhatsApp এর জন্য ManyChat API key লাগবে না। Dashboard এ <strong style={{ color: "white" }}>"Connect WhatsApp"</strong> button এ click করলে QR code আসবে।
                WhatsApp এ QR scan করলেই connected হবে।
              </div>
            </div>
          </div>
        )}

        {tab === "about" && (
          <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 16, padding: 28 }}>
            <div style={{ fontWeight: 800, color: "white", fontSize: 20, marginBottom: 6 }}>Velqo AI 2.0</div>
            <div style={{ color: "#6060a0", fontSize: 14, marginBottom: 24 }}>AI-powered marketing automation platform for Bangladeshi e-commerce</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "WhatsApp", desc: "Baileys — real QR scan connection" },
                { label: "Facebook", desc: "ManyChat API integration" },
                { label: "Instagram", desc: "ManyChat API integration" },
                { label: "Auto Reply", desc: "Keyword-based rules for all platforms" },
                { label: "Database", desc: "PostgreSQL + Drizzle ORM" },
                { label: "Backend", desc: "Express 5, Node.js 24" },
              ].map(i => (
                <div key={i.label} style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.12)", borderRadius: 10, padding: "12px 16px" }}>
                  <div style={{ color: "#a78bfa", fontWeight: 600, fontSize: 13 }}>{i.label}</div>
                  <div style={{ color: "#6060a0", fontSize: 12, marginTop: 3 }}>{i.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

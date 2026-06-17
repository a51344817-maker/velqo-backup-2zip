import { useState, useEffect, useRef } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { useAuth } from "../../contexts/AuthContext";

const DEFAULT_TEMPLATES = [
  { name: "Welcome Message", text: "হ্যালো! আমাদের সাথে যোগাযোগ করার জন্য ধন্যবাক। কীভাবে সাহায্য করতে পারি?" },
  { name: "Away Message", text: "বর্তমানে অফলাইন আছি। শীঘ্রই যোগাযোগ করব।" },
  { name: "Order Confirm", text: "আপনার অর্ডার নিশ্চিত হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।" },
];

type Status = "disconnected" | "connecting" | "qr" | "connected";

interface Rule {
  id: number;
  keyword: string;
  reply: string;
  isActive: boolean;
  platform: string;
}

interface Stats {
  status: Status;
  phone: string | null;
  todayMessages: number;
  todayAutoReplies: number;
  totalMessages: number;
  activeCustomers: number;
}

export default function WhatsAppDash() {
  const { user } = useAuth();
  const userId = String(user?.id ?? "");

  const [status, setStatus] = useState<Status>("disconnected");
  const [qr, setQr] = useState<string | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"overview" | "keywords" | "templates" | "stats">("overview");

  const [rules, setRules] = useState<Rule[]>([]);
  const [rulesLoading, setRulesLoading] = useState(false);
  const [newKw, setNewKw] = useState({ keyword: "", reply: "" });
  const [savingKw, setSavingKw] = useState(false);

  const [autoReply, setAutoReply] = useState(true);

  const [templateModal, setTemplateModal] = useState<{ text: string; name: string } | null>(null);
  const [templateKeyword, setTemplateKeyword] = useState("");
  const [savingTemplate, setSavingTemplate] = useState(false);

  const [qrTimedOut, setQrTimedOut] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchStats = async () => {
    if (!userId) return;
    try {
      const r = await fetch("/api/whatsapp/stats", { credentials: "include" });
      if (r.ok) {
        const d = await r.json();
        setStats(d);
        setStatus(d.status as Status);
      } else {
        const d = await r.json().catch(() => ({}));
        console.log("[WhatsApp] stats error:", r.status, d);
      }
    } catch (e) {
      console.log("[WhatsApp] fetchStats error:", e);
    }
  };

  const fetchRules = async () => {
    setRulesLoading(true);
    try {
      const r = await fetch("/api/rules?platform=whatsapp", { credentials: "include" });
      if (r.ok) {
        setRules(await r.json());
      } else {
        console.log("[WhatsApp] fetchRules error:", r.status);
      }
    } catch (e) {
      console.log("[WhatsApp] fetchRules error:", e);
    } finally {
      setRulesLoading(false);
    }
  };

  const stopPolling = () => {
    if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    if (retryTimerRef.current) { clearTimeout(retryTimerRef.current); retryTimerRef.current = null; }
  };

  const pollQR = () => {
    setQrTimedOut(false);

    retryTimerRef.current = setTimeout(() => {
      setQrTimedOut(prev => {
        if (!prev) return true;
        return prev;
      });
    }, 30000);

    pollRef.current = setInterval(async () => {
      if (!userId) return;
      try {
        const r = await fetch("/api/whatsapp/qr", { credentials: "include" });
        if (r.ok) {
          const d = await r.json();
          if (d.qr) {
            setQr(d.qr);
            setStatus("qr");
            setQrTimedOut(false);
            if (retryTimerRef.current) { clearTimeout(retryTimerRef.current); retryTimerRef.current = null; }
          }
        }

        const sr = await fetch("/api/whatsapp/status", { credentials: "include" });
        if (sr.ok) {
          const sd = await sr.json();
          if (sd.status === "connected") {
            setStatus("connected");
            setQr(null);
            stopPolling();
            fetchStats();
          }
        }
      } catch (e) {
        console.log("[WhatsApp] poll error:", e);
      }
    }, 2000);
  };

  useEffect(() => {
    fetchStats().finally(() => setLoading(false));
    fetchRules();
    return () => { stopPolling(); };
  }, [userId]);

  const handleConnect = async () => {
    if (!userId) return;
    setError(null);
    setQrTimedOut(false);
    setQr(null);
    stopPolling();
    setStatus("connecting");
    try {
      const r = await fetch("/api/whatsapp/connect", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      if (!r.ok) {
        const d = await r.json();
        throw new Error(d.error);
      }
      setStatus("qr");
      pollQR();
    } catch (e: any) {
      setError(e.message ?? "সংযোগে সমস্যা হয়েছে");
      setStatus("disconnected");
    }
  };

  const handleDisconnect = async () => {
    if (!userId) return;
    stopPolling();
    try {
      await fetch("/api/whatsapp/disconnect", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      setStatus("disconnected");
      setQr(null);
      setQrTimedOut(false);
      setStats(null);
    } catch {}
  };

  const addKeyword = async () => {
    if (!newKw.keyword.trim() || !newKw.reply.trim()) return;
    setSavingKw(true);
    try {
      const r = await fetch("/api/rules", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform: "whatsapp", keyword: newKw.keyword.trim(), reply: newKw.reply.trim() }),
      });
      if (r.ok) {
        setNewKw({ keyword: "", reply: "" });
        await fetchRules();
      } else {
        const d = await r.json().catch(() => ({}));
        console.log("[WhatsApp] addKeyword error:", r.status, d);
      }
    } catch (e) {
      console.log("[WhatsApp] addKeyword error:", e);
    } finally {
      setSavingKw(false);
    }
  };

  const deleteRule = async (id: number) => {
    try {
      const r = await fetch(`/api/rules/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (r.ok) {
        setRules(prev => prev.filter(x => x.id !== id));
      } else {
        console.log("[WhatsApp] deleteRule error:", r.status);
      }
    } catch (e) {
      console.log("[WhatsApp] deleteRule error:", e);
    }
  };

  const toggleRule = async (id: number) => {
    try {
      const r = await fetch(`/api/rules/${id}/toggle`, {
        method: "PATCH",
        credentials: "include",
      });
      if (r.ok) {
        const updated = await r.json();
        setRules(prev => prev.map(x => x.id === id ? { ...x, isActive: updated.isActive } : x));
      }
    } catch (e) {
      console.log("[WhatsApp] toggleRule error:", e);
    }
  };

  const saveTemplate = async () => {
    if (!templateModal || !templateKeyword.trim()) return;
    setSavingTemplate(true);
    try {
      const r = await fetch("/api/rules", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: "whatsapp",
          keyword: templateKeyword.trim(),
          reply: templateModal.text,
        }),
      });
      if (r.ok) {
        setTemplateModal(null);
        setTemplateKeyword("");
        await fetchRules();
        setTab("keywords");
      } else {
        const d = await r.json().catch(() => ({}));
        console.log("[WhatsApp] saveTemplate error:", r.status, d);
      }
    } catch (e) {
      console.log("[WhatsApp] saveTemplate error:", e);
    } finally {
      setSavingTemplate(false);
    }
  };

  const connected = status === "connected";
  const isQr = status === "qr";
  const isConnecting = status === "connecting";

  return (
    <DashboardLayout title="WhatsApp Automation">
      <style>{`.tab-btn{background:transparent;border:1px solid transparent;border-radius:8px;padding:8px 18px;color:#6060a0;cursor:pointer;font-size:13px;font-weight:600;transition:all 0.2s}.tab-btn.active{background:rgba(37,211,102,0.1);border-color:rgba(37,211,102,0.3);color:#25D366}`}</style>

      {templateModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setTemplateModal(null)}>
          <div style={{ background: "#0f0f1a", border: "1px solid rgba(139,92,246,0.4)", borderRadius: 16, padding: 28, width: 480, maxWidth: "90vw" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontWeight: 700, color: "white", fontSize: 16, marginBottom: 6 }}>"{templateModal.name}" Template ব্যবহার করুন</div>
            <div style={{ color: "#6060a0", fontSize: 13, marginBottom: 20 }}>কোন keyword এ এই reply পাঠাবেন?</div>
            <div style={{ background: "rgba(37,211,102,0.05)", border: "1px solid rgba(37,211,102,0.15)", borderRadius: 10, padding: 14, marginBottom: 20, color: "#a0a0c0", fontSize: 13 }}>{templateModal.text}</div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Trigger Keyword</div>
              <input
                value={templateKeyword}
                onChange={e => setTemplateKeyword(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") saveTemplate(); }}
                placeholder="যেমন: দাম, price, order..."
                className="input-dark"
                style={{ width: "100%", boxSizing: "border-box" }}
                autoFocus
              />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={saveTemplate} disabled={savingTemplate || !templateKeyword.trim()} style={{ flex: 1, background: "linear-gradient(135deg,#25D366,#1a9e4e)", border: "none", color: "white", padding: "11px 0", borderRadius: 10, cursor: savingTemplate || !templateKeyword.trim() ? "not-allowed" : "pointer", fontWeight: 700, opacity: savingTemplate || !templateKeyword.trim() ? 0.6 : 1 }}>
                {savingTemplate ? "Saving..." : "Save Rule"}
              </button>
              <button onClick={() => { setTemplateModal(null); setTemplateKeyword(""); }} style={{ padding: "11px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 10, color: "#6060a0", cursor: "pointer" }}>বাতিল</button>
            </div>
          </div>
        </div>
      )}

      <div style={{
        background: connected ? "linear-gradient(135deg,rgba(37,211,102,0.1),rgba(37,211,102,0.05))" : "linear-gradient(135deg,rgba(139,92,246,0.12),rgba(79,70,229,0.08))",
        border: `1px solid ${connected ? "rgba(37,211,102,0.3)" : "rgba(139,92,246,0.3)"}`,
        borderRadius: 18, padding: 24, marginBottom: 24,
        display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: connected ? "rgba(37,211,102,0.2)" : "rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>💬</div>
          <div>
            <div style={{ fontWeight: 700, color: "white", fontSize: 16 }}>
              {connected ? `✅ WhatsApp Connected${stats?.phone ? ` — ${stats.phone}` : ""}` :
               isQr ? "📱 QR Code Scan করুন" :
               isConnecting ? "⏳ সংযোগ হচ্ছে..." :
               "Connect Your WhatsApp"}
            </div>
            <div style={{ color: "#6060a0", fontSize: 13, marginTop: 4 }}>
              {connected ? "✅ All systems online — Auto-reply active" :
               isQr ? "নিচের QR code আপনার WhatsApp দিয়ে scan করুন" :
               isConnecting ? "অনুগ্রহ করে অপেক্ষা করুন..." :
               "QR code স্ক্যান করে কানেক্ট করুন"}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {!connected && !isQr && !isConnecting && (
            <button onClick={handleConnect} disabled={loading}
              style={{ background: "linear-gradient(135deg,#25D366,#1a9e4e)", border: "none", color: "white", padding: "10px 22px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
              Connect WhatsApp
            </button>
          )}
          {connected && (
            <button onClick={handleDisconnect}
              style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", padding: "10px 22px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
              Disconnect
            </button>
          )}
          {error && (
            <button onClick={handleConnect}
              style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)", color: "#f59e0b", padding: "10px 22px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
              🔄 Reconnect
            </button>
          )}
        </div>
      </div>

      {error && (
        <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "12px 18px", marginBottom: 20, color: "#ef4444", fontSize: 14 }}>
          ⚠️ {error}
        </div>
      )}

      {isQr && qr && (
        <div style={{ background: "rgba(37,211,102,0.05)", border: "1px solid rgba(37,211,102,0.2)", borderRadius: 14, padding: 24, marginBottom: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div style={{ fontWeight: 700, color: "white", fontSize: 15 }}>📱 WhatsApp-এ QR স্ক্যান করুন</div>
          <img src={qr} alt="WhatsApp QR" style={{ width: 220, height: 220, borderRadius: 12, background: "white", padding: 8 }} />
          <div style={{ color: "#6060a0", fontSize: 13, textAlign: "center" }}>WhatsApp খুলুন → Settings → Linked Devices → Link a Device</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#25D366", fontSize: 13 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#25D366", animation: "pulse 1.5s infinite" }} />
            প্রতি 2 সেকেন্ডে auto-refresh হচ্ছে...
          </div>
        </div>
      )}

      {isQr && !qr && !qrTimedOut && (
        <div style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 14, padding: 24, marginBottom: 24, display: "flex", alignItems: "center", gap: 12, justifyContent: "center" }}>
          <div style={{ width: 20, height: 20, border: "2px solid #7c3aed", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
          <span style={{ color: "#a78bfa", fontSize: 14 }}>QR তৈরি হচ্ছে... অনুগ্রহ করে অপেক্ষা করুন</span>
        </div>
      )}

      {isQr && !qr && qrTimedOut && (
        <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 14, padding: 24, marginBottom: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 28 }}>⏱️</span>
          <div style={{ color: "#f59e0b", fontWeight: 700, fontSize: 15 }}>QR আসতে দেরি হচ্ছে</div>
          <div style={{ color: "#a0a0c0", fontSize: 13, textAlign: "center" }}>৩০ সেকেন্ডেও QR আসেনি। আবার চেষ্টা করুন।</div>
          <button onClick={handleConnect} style={{ background: "linear-gradient(135deg,#25D366,#1a9e4e)", border: "none", color: "white", padding: "10px 28px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
            🔄 আবার চেষ্টা করুন
          </button>
        </div>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {(["overview", "keywords", "templates", "stats"] as const).map(t => (
          <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>{t}</button>
        ))}
      </div>

      {tab === "overview" && (
        <div>
          {loading ? (
            <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#6060a0", marginBottom: 24 }}>
              <div className="dots-loader"><div className="dot dot-1"/><div className="dot dot-2"/><div className="dot dot-3"/><div className="dot dot-4"/></div>
              Stats লোড হচ্ছে...
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
              {[
                { label: "আজকের মেসেজ",  value: stats?.todayMessages ?? 0,    color: "#7c3aed", icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" },
                { label: "অটো-রিপ্লাই",  value: stats?.todayAutoReplies ?? 0, color: "#25D366", icon: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png" },
                { label: "একটিভ কাস্টমার", value: stats?.activeCustomers ?? 0, color: "#06b6d4", icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png" },
                { label: "মোট মেসেজ",    value: stats?.totalMessages ?? 0,    color: "#f59e0b", icon: "https://cdn-icons-png.flaticon.com/512/2460/2460471.png" },
              ].map(s => (
                <div key={s.label} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 20 }}>
                  <img src={s.icon} alt={s.label} style={{ width: 36, height: 36, objectFit: "contain", filter: `drop-shadow(0 0 8px ${s.color})`, marginBottom: 8, display: "block" }} />
                  <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8 }}>{s.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "white" }}>{s.value.toLocaleString()}</div>
                  {connected ? (
                    <div style={{ fontSize: 11, color: "#25D366", marginTop: 6 }}>● Live data</div>
                  ) : (
                    <div style={{ fontSize: 11, color: "#6060a0", marginTop: 6 }}>Connect করুন</div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ fontWeight: 700, color: "white" }}>Auto Reply</span>
                <div onClick={() => setAutoReply(a => !a)} style={{ width: 48, height: 26, borderRadius: 13, background: autoReply ? "#25D366" : "rgba(139,92,246,0.2)", cursor: "pointer", position: "relative", transition: "all 0.3s", border: "1px solid rgba(139,92,246,0.2)" }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 2, left: autoReply ? 24 : 3, transition: "left 0.3s" }} />
                </div>
              </div>
              <p style={{ color: "#6060a0", fontSize: 13 }}>{autoReply ? "অটো-রিপ্লাই চালু আছে।" : "অটো-রিপ্লাই বন্ধ আছে।"}</p>
              <div style={{ marginTop: 14, fontSize: 13, color: "#a0a0c0" }}>
                সক্রিয় rules: <span style={{ color: "#25D366", fontWeight: 700 }}>{rules.filter(r => r.isActive).length}</span>
              </div>
            </div>
            <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 700, color: "white", marginBottom: 12 }}>Connection Info</div>
              {connected ? (
                <>
                  <div style={{ fontSize: 13, color: "#25D366", marginBottom: 8 }}>✅ All systems online</div>
                  <div style={{ fontSize: 13, color: "#6060a0" }}>Phone: {stats?.phone ?? "—"}</div>
                  <div style={{ fontSize: 13, color: "#6060a0", marginTop: 4 }}>Auto-reply: {autoReply ? "চালু" : "বন্ধ"}</div>
                </>
              ) : (
                <div style={{ fontSize: 13, color: "#ef4444" }}>⚠️ Disconnected — Connect করুন</div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === "keywords" && (
        <div>
          <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 14, padding: 24, marginBottom: 20 }}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 16 }}>নতুন Keyword Rule যোগ করুন</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 12, alignItems: "flex-end" }}>
              <div>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Keyword</div>
                <input className="input-dark" value={newKw.keyword} onChange={e => setNewKw(n => ({ ...n, keyword: e.target.value }))} placeholder="যেমন: দাম, price" onKeyDown={e => { if (e.key === "Enter") addKeyword(); }} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Auto Reply</div>
                <input className="input-dark" value={newKw.reply} onChange={e => setNewKw(n => ({ ...n, reply: e.target.value }))} placeholder="স্বয়ংক্রিয় উত্তর লিখুন..." onKeyDown={e => { if (e.key === "Enter") addKeyword(); }} />
              </div>
              <button className="btn-primary" onClick={addKeyword} disabled={savingKw || !newKw.keyword.trim() || !newKw.reply.trim()} style={{ height: 42, padding: "0 20px", opacity: savingKw ? 0.7 : 1 }}>
                {savingKw ? "Saving..." : "Add"}
              </button>
            </div>
          </div>

          {rulesLoading ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#6060a0", padding: 20 }}>
              <div style={{ width: 16, height: 16, border: "2px solid #7c3aed", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              Rules লোড হচ্ছে...
            </div>
          ) : rules.length === 0 ? (
            <div style={{ textAlign: "center", color: "#6060a0", padding: 40, background: "rgba(15,15,26,0.6)", borderRadius: 14, border: "1px dashed rgba(139,92,246,0.2)" }}>
              কোনো keyword rule নেই। উপরে add করুন।
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {rules.map(k => (
                <div key={k.id} style={{ background: "rgba(15,15,26,0.9)", border: `1px solid ${k.isActive ? "rgba(37,211,102,0.15)" : "rgba(139,92,246,0.12)"}`, borderRadius: 12, padding: "14px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ flex: 1, display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{ background: k.isActive ? "rgba(37,211,102,0.1)" : "rgba(100,100,120,0.15)", border: `1px solid ${k.isActive ? "rgba(37,211,102,0.3)" : "rgba(100,100,120,0.3)"}`, color: k.isActive ? "#25D366" : "#6060a0", padding: "3px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>{k.keyword}</span>
                    <span style={{ color: "#8080b0", fontSize: 13, flex: 1 }}>{k.reply}</span>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    <button onClick={() => toggleRule(k.id)} style={{ background: k.isActive ? "rgba(245,158,11,0.1)" : "rgba(37,211,102,0.1)", border: `1px solid ${k.isActive ? "rgba(245,158,11,0.3)" : "rgba(37,211,102,0.3)"}`, color: k.isActive ? "#f59e0b" : "#25D366", padding: "4px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>
                      {k.isActive ? "Pause" : "Enable"}
                    </button>
                    <button onClick={() => deleteRule(k.id)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", padding: "4px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "templates" && (
        <div>
          <div style={{ color: "#6060a0", fontSize: 13, marginBottom: 16 }}>
            "Use" বাটন চাপলে keyword input করে rule হিসেবে save করুন।
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
            {DEFAULT_TEMPLATES.map(t => (
              <div key={t.name} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 22 }}>
                <div style={{ fontWeight: 700, color: "#a78bfa", marginBottom: 10 }}>{t.name}</div>
                <div style={{ color: "#8080b0", fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{t.text}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    className="btn-primary"
                    style={{ padding: "6px 14px", fontSize: 12 }}
                    onClick={() => { setTemplateModal(t); setTemplateKeyword(""); }}
                  >
                    Use
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "stats" && (
        <div>
          <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 28 }}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 20 }}>Lifetime Statistics</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {[
                { label: "মোট মেসেজ",    value: stats?.totalMessages ?? 0 },
                { label: "মোট অটো-রিপ্লাই", value: stats?.todayAutoReplies ?? 0 },
                { label: "একটিভ কাস্টমার", value: stats?.activeCustomers ?? 0 },
              ].map(s => (
                <div key={s.label} style={{ background: "rgba(37,211,102,0.05)", border: "1px solid rgba(37,211,102,0.15)", borderRadius: 12, padding: 20, textAlign: "center" }}>
                  <div style={{ fontSize: 32, fontWeight: 800, color: "#25D366" }}>{s.value}</div>
                  <div style={{ fontSize: 13, color: "#6060a0", marginTop: 6 }}>{s.label}</div>
                </div>
              ))}
            </div>
            {!connected && (
              <div style={{ marginTop: 20, textAlign: "center", color: "#f59e0b", fontSize: 13 }}>⚠️ Real-time data দেখতে WhatsApp connect করুন</div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
      `}</style>
    </DashboardLayout>
  );
}

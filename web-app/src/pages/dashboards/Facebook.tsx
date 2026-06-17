import { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const FB = "#1877F2";
const api = (url: string, opts?: RequestInit) =>
  fetch(url, { credentials: "include", headers: { "Content-Type": "application/json" }, ...opts });

interface Rule { id: number; keyword: string; reply: string; is_active: boolean; }
interface Post { id: number; content: string; scheduled_at: string | null; status: string; created_at: string; }
interface FbStats { connected: boolean; pageName: string | null; subscribers: number; totalMessages: number; todayMessages: number; autoReplies: number; }

const card: React.CSSProperties = { background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 22, marginBottom: 16 };
const inp: React.CSSProperties  = { width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 8, padding: "10px 14px", color: "#f0f0ff", fontSize: 14, outline: "none", boxSizing: "border-box" };
const btn = (col = FB): React.CSSProperties => ({ background: `linear-gradient(135deg,${col},${col}bb)`, border: "none", borderRadius: 9, padding: "10px 22px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" });

function Toggle({ val, onChange }: { val: boolean; onChange: (v: boolean) => void }) {
  return (
    <div onClick={() => onChange(!val)} style={{ width: 48, height: 26, borderRadius: 13, background: val ? FB : "rgba(139,92,246,0.2)", cursor: "pointer", position: "relative", transition: "background 0.3s", flexShrink: 0 }}>
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: val ? 25 : 3, transition: "left 0.3s" }} />
    </div>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }} onClick={onClose}>
      <div style={{ background: "#0f0f1a", border: "1px solid rgba(24,119,242,0.3)", borderRadius: 16, padding: 28, width: 480, maxWidth: "90vw" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#6060a0", fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function RuleModal({ rule, onSave, onClose }: { rule: Rule | null; onSave: (r: Rule) => void; onClose: () => void }) {
  const [kw, setKw]   = useState(rule?.keyword ?? "");
  const [rep, setRep] = useState(rule?.reply ?? "");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const save = async () => {
    if (!kw.trim() || !rep.trim()) { setErr("Keyword ও Reply দুটোই দিন"); return; }
    setSaving(true); setErr("");
    try {
      const r = rule
        ? await api(`/api/rules/${rule.id}`, { method: "PUT", body: JSON.stringify({ keyword: kw, reply: rep }) })
        : await api("/api/rules", { method: "POST", body: JSON.stringify({ platform: "facebook_comment", keyword: kw, reply: rep }) });
      if (!r.ok) { const d = await r.json(); setErr(d.error || "Error"); return; }
      onSave(await r.json());
    } catch { setErr("Network error"); } finally { setSaving(false); }
  };

  return (
    <Modal title={rule ? "Rule Edit করুন" : "নতুন Comment Rule যোগ করুন"} onClose={onClose}>
      <div style={{ marginBottom: 14 }}>
        <label style={{ color: "#60a5fa", fontSize: 11, fontWeight: 700, letterSpacing: 2, display: "block", marginBottom: 6 }}>TRIGGER KEYWORD</label>
        <input value={kw} onChange={e => setKw(e.target.value)} placeholder="যেমন: দাম কত, price, কোথায়" style={inp} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ color: "#60a5fa", fontSize: 11, fontWeight: 700, letterSpacing: 2, display: "block", marginBottom: 6 }}>AUTO REPLY MESSAGE</label>
        <textarea value={rep} onChange={e => setRep(e.target.value)} placeholder="স্বয়ংক্রিয় উত্তরের বার্তা লিখুন..." rows={4} style={{ ...inp, resize: "vertical", fontFamily: "inherit" }} />
      </div>
      {err && <div style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>⚠️ {err}</div>}
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 18px", color: "#a0a0c0", cursor: "pointer", fontSize: 13 }}>বাতিল</button>
        <button onClick={save} disabled={saving} style={{ ...btn(), opacity: saving ? 0.7 : 1 }}>{saving ? "Saving..." : rule ? "Update করুন" : "Save করুন"}</button>
      </div>
    </Modal>
  );
}

function ConnectModal({ onConnect, onClose }: { onConnect: (key: string) => void; onClose: () => void }) {
  const [key, setKey] = useState("");
  const [err, setErr] = useState("");
  return (
    <Modal title="Facebook Connect করুন" onClose={onClose}>
      <div style={{ fontSize: 13, color: "#a0a0c0", marginBottom: 16 }}>
        Facebook auto-reply চালু করতে ManyChat API key দিন।
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ color: "#60a5fa", fontSize: 11, fontWeight: 700, letterSpacing: 2, display: "block", marginBottom: 6 }}>MANYCHAT API KEY</label>
        <input value={key} onChange={e => setKey(e.target.value)} placeholder="eyJ0eXAiOiJKV1Qi..." style={inp} />
        <div style={{ fontSize: 11, color: "#5050a0", marginTop: 6 }}>ManyChat → Settings → API → Token copy করুন</div>
      </div>
      {err && <div style={{ color: "#ef4444", fontSize: 13, marginBottom: 12 }}>⚠️ {err}</div>}
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 18px", color: "#a0a0c0", cursor: "pointer", fontSize: 13 }}>বাতিল</button>
        <button onClick={() => { if (!key.trim()) { setErr("API key দিন"); return; } onConnect(key); }} style={btn()}>Connect করুন</button>
      </div>
    </Modal>
  );
}

export default function FacebookDash() {
  const [stats, setStats]       = useState<FbStats | null>(null);
  const [loading, setLoading]   = useState(true);
  const [rules, setRules]       = useState<Rule[]>([]);
  const [posts, setPosts]       = useState<Post[]>([]);
  const [settings, setSettings] = useState<Record<string, boolean>>({ auto_comment: true, auto_inbox: false });
  const [tab, setTab]           = useState<"overview" | "comments" | "scheduler" | "analytics">("overview");
  const [modal, setModal]       = useState<"connect" | "rule-add" | "rule-edit" | null>(null);
  const [editRule, setEditRule] = useState<Rule | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError]       = useState<string | null>(null);
  const [msg, setMsg]           = useState<{ text: string; ok: boolean } | null>(null);
  const [newPost, setNewPost]   = useState("");
  const [schedDate, setSchedDate] = useState("");
  const [posting, setPosting]   = useState(false);

  const showMsg = (text: string, ok = true) => { setMsg({ text, ok }); setTimeout(() => setMsg(null), 3500); };

  const loadAll = useCallback(async () => {
    const [sRes, stRes, rRes, pRes] = await Promise.all([
      api("/api/facebook/stats"),
      api("/api/facebook/settings"),
      api("/api/rules?platform=facebook_comment"),
      api("/api/facebook/posts"),
    ]);
    if (sRes.ok)  setStats(await sRes.json());
    if (stRes.ok) {
      const st = await stRes.json();
      setSettings({
        auto_comment: st.auto_comment !== undefined ? st.auto_comment === "true" : true,
        auto_inbox:   st.auto_inbox   !== undefined ? st.auto_inbox   === "true" : false,
      });
    }
    if (rRes.ok) setRules(await rRes.json());
    if (pRes.ok) setPosts(await pRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  const saveSetting = async (key: string, value: boolean) => {
    setSettings(s => ({ ...s, [key]: value }));
    await api("/api/facebook/settings", { method: "POST", body: JSON.stringify({ key, value: String(value) }) });
  };

  const handleConnect = async (key: string) => {
    setConnecting(true); setError(null);
    try {
      const r = await api("/api/facebook/connect", { method: "POST", body: JSON.stringify({ manychatApiKey: key }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setModal(null);
      showMsg("✅ Facebook connected!");
      loadAll();
    } catch (e: any) {
      setError(e.message ?? "সংযোগে সমস্যা হয়েছে");
    } finally { setConnecting(false); }
  };

  const handleDisconnect = async () => {
    await api("/api/facebook/disconnect", { method: "POST", body: JSON.stringify({}) });
    setStats(s => s ? { ...s, connected: false } : null);
    showMsg("Disconnected");
  };

  const deleteRule = async (id: number) => {
    await api(`/api/rules/${id}`, { method: "DELETE" });
    setRules(r => r.filter(x => x.id !== id));
    showMsg("✅ Rule মুছে ফেলা হয়েছে");
  };

  const onRuleSaved = (rule: Rule) => {
    setRules(r => { const idx = r.findIndex(x => x.id === rule.id); return idx >= 0 ? r.map(x => x.id === rule.id ? rule : x) : [rule, ...r]; });
    setModal(null);
    showMsg("✅ Rule save হয়েছে");
  };

  const schedulePost = async () => {
    if (!newPost.trim()) return;
    setPosting(true);
    try {
      const r = await api("/api/facebook/posts", { method: "POST", body: JSON.stringify({ content: newPost, scheduled_at: schedDate || null }) });
      if (!r.ok) { showMsg("❌ Post save হয়নি", false); return; }
      const post = await r.json();
      setPosts(p => [post, ...p]);
      setNewPost(""); setSchedDate("");
      showMsg("✅ Post scheduled হয়েছে!");
    } catch { showMsg("❌ Network error", false); } finally { setPosting(false); }
  };

  const deletePost = async (id: number) => {
    await api(`/api/facebook/posts/${id}`, { method: "DELETE" });
    setPosts(p => p.filter(x => x.id !== id));
    showMsg("✅ Post মুছে ফেলা হয়েছে");
  };

  const connected = stats?.connected ?? false;

  return (
    <DashboardLayout title="Facebook Automation">
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } .fb-tab{background:transparent;border:1px solid transparent;border-radius:8px;padding:8px 18px;color:#6060a0;cursor:pointer;font-size:13px;font-weight:600;transition:all 0.2s}.fb-tab.active{background:rgba(24,119,242,0.1);border-color:rgba(24,119,242,0.4);color:#1877F2}`}</style>

      {modal === "connect"   && <ConnectModal onConnect={handleConnect} onClose={() => setModal(null)} />}
      {modal === "rule-add"  && <RuleModal rule={null}     onSave={onRuleSaved} onClose={() => setModal(null)} />}
      {modal === "rule-edit" && <RuleModal rule={editRule} onSave={onRuleSaved} onClose={() => setModal(null)} />}

      {msg && (
        <div style={{ background: msg.ok ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)", border: `1px solid ${msg.ok ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}`, borderRadius: 10, padding: "10px 16px", color: msg.ok ? "#22c55e" : "#ef4444", fontSize: 13, marginBottom: 14 }}>{msg.text}</div>
      )}
      {error && (
        <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "10px 16px", marginBottom: 14, color: "#ef4444", fontSize: 14 }}>⚠️ {error}</div>
      )}

      {/* Connection Banner */}
      <div style={{ background: connected ? "linear-gradient(135deg,rgba(24,119,242,0.1),rgba(24,119,242,0.05))" : "linear-gradient(135deg,rgba(139,92,246,0.12),rgba(79,70,229,0.08))", border: `1px solid ${connected ? "rgba(24,119,242,0.4)" : "rgba(139,92,246,0.3)"}`, borderRadius: 18, padding: 24, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: connected ? "rgba(24,119,242,0.2)" : "rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>📘</div>
          <div>
            <div style={{ fontWeight: 700, color: "white", fontSize: 16 }}>
              {connected ? `✅ Facebook Connected${stats?.pageName ? ` — ${stats.pageName}` : ""}` : "Connect Facebook Page"}
            </div>
            <div style={{ color: "#6060a0", fontSize: 13, marginTop: 4 }}>
              {connected ? "✅ ManyChat active — Auto-reply চলছে" : "ManyChat API key দিয়ে connect করুন"}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {!connected && (
            <button onClick={() => setModal("connect")} disabled={connecting} style={{ ...btn(), opacity: connecting ? 0.7 : 1 }}>
              {connecting ? "Connecting..." : "Connect Facebook"}
            </button>
          )}
          {connected && (
            <button onClick={handleDisconnect} style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", padding: "10px 22px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>Disconnect</button>
          )}
        </div>
      </div>

      {!connected && (
        <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#a0a0c0", marginBottom: 16 }}>
          💡 <strong style={{ color: "#f59e0b" }}>ManyChat API key প্রয়োজন।</strong> Auto comment reply ও inbox reply চালু করতে Facebook page ManyChat-এ connect করুন এবং API key দিন। Rules এখনই save করতে পারবেন।
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {(["overview", "comments", "scheduler", "analytics"] as const).map(t => (
          <button key={t} className={`fb-tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>{t}</button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === "overview" && (
        <div>
          {loading ? (
            <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#6060a0", marginBottom: 24 }}>
              <div className="dots-loader"><div className="dot dot-1"/><div className="dot dot-2"/><div className="dot dot-3"/><div className="dot dot-4"/></div>
              Stats লোড হচ্ছে...
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { l: "Subscribers",    v: stats?.subscribers ?? 0,    color: FB },
                { l: "আজকের মেসেজ",   v: stats?.todayMessages ?? 0,   color: "#06b6d4" },
                { l: "Auto Replies",   v: stats?.autoReplies ?? 0,    color: "#22c55e" },
                { l: "মোট মেসেজ",    v: stats?.totalMessages ?? 0,   color: "#f59e0b" },
              ].map(s => (
                <div key={s.l} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 20 }}>
                  <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8 }}>{s.l}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.v.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: connected ? "#22c55e" : "#6060a0", marginTop: 6 }}>{connected ? "● Live" : "Disconnected"}</div>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { key: "auto_comment", label: "Auto Comment Reply", desc: "পোস্টের কমেন্টে স্বয়ংক্রিয় উত্তর" },
              { key: "auto_inbox",   label: "Auto Inbox Reply",   desc: "Messenger-এ স্বয়ংক্রিয় উত্তর" },
            ].map(item => (
              <div key={item.key} style={card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, color: "white" }}>{item.label}</span>
                  <Toggle val={settings[item.key] ?? false} onChange={v => saveSetting(item.key, v)} />
                </div>
                <p style={{ color: "#6060a0", fontSize: 13, margin: 0 }}>{item.desc}</p>
                {!connected && (
                  <div style={{ fontSize: 11, color: "#5050a0", marginTop: 8 }}>ManyChat API key দিয়ে connect করলে active হবে</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comments Tab */}
      {tab === "comments" && (
        <div>
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontWeight: 700, color: "white", fontSize: 15 }}>💬 Comment Auto-Reply Rules</div>
              <button onClick={() => setModal("rule-add")} style={btn()}>+ Add Rule</button>
            </div>
            <div style={{ background: "rgba(24,119,242,0.05)", border: "1px solid rgba(24,119,242,0.15)", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "#6060a0", marginBottom: 16 }}>
              ℹ️ ManyChat API key দিয়ে Facebook connect করলে এই rules গুলো live হবে। Auto comment reply চালু করতে ManyChat থেকে Facebook page connect করুন।
            </div>
            {rules.length === 0 ? (
              <div style={{ color: "#4040a0", fontSize: 13, padding: "20px 0", textAlign: "center" }}>এখনো কোনো comment rule নেই। "+ Add Rule" দিয়ে যোগ করুন।</div>
            ) : rules.map(rule => (
              <div key={rule.id} style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 14, background: "rgba(24,119,242,0.05)", border: "1px solid rgba(24,119,242,0.15)", borderRadius: 10, padding: 14, alignItems: "center", marginBottom: 10 }}>
                <span style={{ background: "rgba(24,119,242,0.15)", color: "#60a5fa", padding: "4px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, wordBreak: "break-word" }}>/{rule.keyword}</span>
                <span style={{ color: "#a0a0c0", fontSize: 13, wordBreak: "break-word" }}>{rule.reply}</span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => { setEditRule(rule); setModal("rule-edit"); }} style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", color: "#a78bfa", padding: "6px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Edit</button>
                  <button onClick={() => deleteRule(rule.id)} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", color: "#ef4444", padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scheduler Tab */}
      {tab === "scheduler" && (
        <div>
          <div style={card}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 16 }}>📅 Schedule New Post</div>
            <textarea value={newPost} onChange={e => setNewPost(e.target.value)} placeholder="পোস্ট কন্টেন্ট লিখুন..." style={{ ...inp, minHeight: 100, resize: "vertical", fontFamily: "inherit" }} />
            <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <input type="datetime-local" value={schedDate} onChange={e => setSchedDate(e.target.value)} style={{ ...inp, flex: 1 }} />
              <button onClick={schedulePost} disabled={posting || !newPost.trim()} style={{ ...btn(), opacity: posting || !newPost.trim() ? 0.6 : 1, whiteSpace: "nowrap" }}>
                {posting ? "Saving..." : "📤 Schedule Post"}
              </button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {posts.length === 0 && (
              <div style={{ color: "#4040a0", fontSize: 13, padding: "20px 0", textAlign: "center" }}>কোনো scheduled post নেই।</div>
            )}
            {posts.map(p => (
              <div key={p.id} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.12)", borderRadius: 12, padding: "16px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#c0c0e0", fontSize: 14, marginBottom: 8 }}>{p.content}</div>
                  <div style={{ fontSize: 12, color: "#6060a0" }}>
                    📅 {p.scheduled_at ? new Date(p.scheduled_at).toLocaleString("bn-BD") : "Immediately"}
                    <span style={{ marginLeft: 12 }}>🕐 {new Date(p.created_at).toLocaleDateString("en-GB")}</span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <span style={{ background: p.status === "published" ? "rgba(34,197,94,0.1)" : "rgba(245,158,11,0.1)", border: `1px solid ${p.status === "published" ? "rgba(34,197,94,0.3)" : "rgba(245,158,11,0.3)"}`, color: p.status === "published" ? "#22c55e" : "#f59e0b", padding: "3px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600 }}>{p.status}</span>
                  <button onClick={() => deletePost(p.id)} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", color: "#ef4444", padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {tab === "analytics" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={card}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 20 }}>Message Activity</div>
            <div style={{ height: 160, display: "flex", alignItems: "flex-end", gap: 10 }}>
              {[40, 70, 55, 85, 65, 90, 75].map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, background: `linear-gradient(180deg,${FB},#0d5fd9)`, borderRadius: 4 }} />
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "#4040a0" }}>
              {["Mo","Tu","We","Th","Fr","Sa","Su"].map(d => <span key={d}>{d}</span>)}
            </div>
          </div>
          <div style={card}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 20 }}>Live Stats</div>
            {[
              { label: "Subscribers",    value: stats?.subscribers ?? 0 },
              { label: "Auto Replies",   value: stats?.autoReplies ?? 0 },
              { label: "Total Messages", value: stats?.totalMessages ?? 0 },
            ].map(s => (
              <div key={s.label} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13 }}>
                  <span style={{ color: "#a0a0c0" }}>{s.label}</span>
                  <span style={{ color: FB, fontWeight: 700 }}>{s.value.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

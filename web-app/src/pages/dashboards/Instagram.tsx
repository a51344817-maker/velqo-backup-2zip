import { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const IG = "#E1306C";
const api = (url: string, opts?: RequestInit) =>
  fetch(url, { credentials: "include", headers: { "Content-Type": "application/json" }, ...opts });

interface Rule { id: number; keyword: string; reply: string; is_active: boolean; platform: string; }
interface IgStats { connected: boolean; username: string | null; followers: number; totalDMs: number; todayDMs: number; autoReplies: number; }

const card: React.CSSProperties = { background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 22, marginBottom: 16 };
const inp: React.CSSProperties  = { width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 8, padding: "10px 14px", color: "#f0f0ff", fontSize: 14, outline: "none", boxSizing: "border-box" };
const btn = (col = IG): React.CSSProperties => ({ background: `linear-gradient(135deg,${col},${col}cc)`, border: "none", borderRadius: 9, padding: "10px 22px", color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" });

function Toggle({ val, onChange, color = IG }: { val: boolean; onChange: (v: boolean) => void; color?: string }) {
  return (
    <div onClick={() => onChange(!val)} style={{ width: 48, height: 26, borderRadius: 13, background: val ? color : "rgba(139,92,246,0.2)", cursor: "pointer", position: "relative", transition: "background 0.3s", flexShrink: 0 }}>
      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: val ? 25 : 3, transition: "left 0.3s" }} />
    </div>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }} onClick={onClose}>
      <div style={{ background: "#0f0f1a", border: "1px solid rgba(225,48,108,0.3)", borderRadius: 16, padding: 28, width: 480, maxWidth: "90vw" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#6060a0", fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function RuleModal({ rule, platform, onSave, onClose }: { rule: Rule | null; platform: string; onSave: (r: Rule) => void; onClose: () => void }) {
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
        : await api("/api/rules", { method: "POST", body: JSON.stringify({ platform, keyword: kw, reply: rep }) });
      if (!r.ok) { const d = await r.json(); setErr(d.error || "Error"); return; }
      onSave(await r.json());
    } catch { setErr("Network error"); } finally { setSaving(false); }
  };

  return (
    <Modal title={rule ? "Rule Edit করুন" : "নতুন Rule যোগ করুন"} onClose={onClose}>
      <div style={{ marginBottom: 14 }}>
        <label style={{ color: "#c084fc", fontSize: 11, fontWeight: 700, letterSpacing: 2, display: "block", marginBottom: 6 }}>TRIGGER KEYWORD</label>
        <input value={kw} onChange={e => setKw(e.target.value)} placeholder="যেমন: price, দাম, shipping" style={inp} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ color: "#c084fc", fontSize: 11, fontWeight: 700, letterSpacing: 2, display: "block", marginBottom: 6 }}>AUTO REPLY MESSAGE</label>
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

function ConnectModal({ onConnect, onClose }: { onConnect: (key?: string) => void; onClose: () => void }) {
  const [key, setKey] = useState("");
  return (
    <Modal title="Instagram Connect করুন" onClose={onClose}>
      <div style={{ fontSize: 13, color: "#a0a0c0", marginBottom: 16 }}>
        ManyChat API key দিয়ে Instagram auto-reply চালু করুন। Facebook connected থাকলে key ছাড়াও কাজ করে।
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ color: "#c084fc", fontSize: 11, fontWeight: 700, letterSpacing: 2, display: "block", marginBottom: 6 }}>MANYCHAT API KEY (Optional)</label>
        <input value={key} onChange={e => setKey(e.target.value)} placeholder="eyJ0eXAiOiJKV1Qi... (optional)" style={inp} />
        <div style={{ fontSize: 11, color: "#5050a0", marginTop: 6 }}>ManyChat → Settings → API → Token copy করুন</div>
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "9px 18px", color: "#a0a0c0", cursor: "pointer", fontSize: 13 }}>বাতিল</button>
        <button onClick={() => onConnect(key || undefined)} style={btn()}>Connect করুন</button>
      </div>
    </Modal>
  );
}

export default function InstagramDash() {
  const [stats, setStats]           = useState<IgStats | null>(null);
  const [loading, setLoading]       = useState(true);
  const [dmRules, setDmRules]       = useState<Rule[]>([]);
  const [cmtRules, setCmtRules]     = useState<Rule[]>([]);
  const [settings, setSettings]     = useState<Record<string, boolean>>({ dm_auto: true, story_auto: false, comment_auto: true });
  const [modal, setModal]           = useState<"connect" | "dm-add" | "dm-edit" | "cmt-add" | "cmt-edit" | null>(null);
  const [editRule, setEditRule]     = useState<Rule | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [error, setError]           = useState<string | null>(null);
  const [msg, setMsg]               = useState<string | null>(null);

  const showMsg = (t: string) => { setMsg(t); setTimeout(() => setMsg(null), 3000); };

  const loadAll = useCallback(async () => {
    const [sRes, stRes, dmRes, cmtRes] = await Promise.all([
      api("/api/instagram/stats"),
      api("/api/instagram/settings"),
      api("/api/rules?platform=instagram"),
      api("/api/rules?platform=instagram_comment"),
    ]);
    if (sRes.ok)   setStats(await sRes.json());
    if (stRes.ok) {
      const st = await stRes.json();
      setSettings({
        dm_auto:      st.dm_auto      !== undefined ? st.dm_auto === "true"      : true,
        story_auto:   st.story_auto   !== undefined ? st.story_auto === "true"   : false,
        comment_auto: st.comment_auto !== undefined ? st.comment_auto === "true" : true,
      });
    }
    if (dmRes.ok)  setDmRules(await dmRes.json());
    if (cmtRes.ok) setCmtRules(await cmtRes.json());
    setLoading(false);
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  const saveSetting = async (key: string, value: boolean) => {
    setSettings(s => ({ ...s, [key]: value }));
    await api("/api/instagram/settings", { method: "POST", body: JSON.stringify({ key, value: String(value) }) });
  };

  const handleConnect = async (key?: string) => {
    setConnecting(true); setError(null);
    try {
      const r = await api("/api/instagram/connect", { method: "POST", body: JSON.stringify({ manychatApiKey: key }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setModal(null);
      showMsg("✅ Instagram connected!");
      loadAll();
    } catch (e: any) {
      setError(e.message ?? "সংযোগে সমস্যা হয়েছে");
    } finally { setConnecting(false); }
  };

  const handleDisconnect = async () => {
    await api("/api/instagram/disconnect", { method: "POST", body: JSON.stringify({}) });
    setStats(s => s ? { ...s, connected: false } : null);
    showMsg("Disconnected");
  };

  const deleteRule = async (id: number, type: "dm" | "cmt") => {
    await api(`/api/rules/${id}`, { method: "DELETE" });
    if (type === "dm") setDmRules(r => r.filter(x => x.id !== id));
    else setCmtRules(r => r.filter(x => x.id !== id));
    showMsg("✅ Rule মুছে ফেলা হয়েছে");
  };

  const onRuleSaved = (rule: Rule, type: "dm" | "cmt") => {
    if (type === "dm") setDmRules(r => { const idx = r.findIndex(x => x.id === rule.id); return idx >= 0 ? r.map(x => x.id === rule.id ? rule : x) : [rule, ...r]; });
    else               setCmtRules(r => { const idx = r.findIndex(x => x.id === rule.id); return idx >= 0 ? r.map(x => x.id === rule.id ? rule : x) : [rule, ...r]; });
    setModal(null);
    showMsg("✅ Rule save হয়েছে");
  };

  const connected = stats?.connected ?? false;

  return (
    <DashboardLayout title="Instagram Automation">
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      {modal === "connect" && <ConnectModal onConnect={handleConnect} onClose={() => setModal(null)} />}
      {(modal === "dm-add" || modal === "dm-edit") && (
        <RuleModal rule={modal === "dm-edit" ? editRule : null} platform="instagram"
          onSave={r => onRuleSaved(r, "dm")} onClose={() => setModal(null)} />
      )}
      {(modal === "cmt-add" || modal === "cmt-edit") && (
        <RuleModal rule={modal === "cmt-edit" ? editRule : null} platform="instagram_comment"
          onSave={r => onRuleSaved(r, "cmt")} onClose={() => setModal(null)} />
      )}

      {msg && (
        <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 10, padding: "10px 16px", color: "#22c55e", fontSize: 13, marginBottom: 14 }}>{msg}</div>
      )}
      {error && (
        <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "10px 16px", marginBottom: 14, color: "#ef4444", fontSize: 14 }}>⚠️ {error}</div>
      )}

      {/* Connection Banner */}
      <div style={{ background: connected ? "linear-gradient(135deg,rgba(225,48,108,0.1),rgba(225,48,108,0.05))" : "linear-gradient(135deg,rgba(139,92,246,0.12),rgba(79,70,229,0.08))", border: `1px solid ${connected ? "rgba(225,48,108,0.4)" : "rgba(139,92,246,0.3)"}`, borderRadius: 18, padding: 24, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: connected ? "rgba(225,48,108,0.2)" : "rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>📸</div>
          <div>
            <div style={{ fontWeight: 700, color: "white", fontSize: 16 }}>
              {connected ? `✅ Instagram Connected${stats?.username ? ` — @${stats.username}` : ""}` : "Connect Instagram"}
            </div>
            <div style={{ color: "#6060a0", fontSize: 13, marginTop: 4 }}>
              {connected ? "✅ ManyChat active — Auto-reply চলছে" : "ManyChat API key দিয়ে Instagram connect করুন"}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {!connected && (
            <button onClick={() => setModal("connect")} disabled={connecting} style={{ ...btn(), opacity: connecting ? 0.7 : 1 }}>
              {connecting ? "Connecting..." : "Connect Instagram"}
            </button>
          )}
          {connected && (
            <button onClick={handleDisconnect} style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", padding: "10px 22px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>Disconnect</button>
          )}
        </div>
      </div>

      {/* ManyChat note */}
      {!connected && (
        <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#a0a0c0", marginBottom: 16 }}>
          💡 <strong style={{ color: "#f59e0b" }}>ManyChat API key প্রয়োজন।</strong> Auto-reply কাজ করাতে Facebook page ও Instagram account ManyChat-এ connect করুন, তারপর API key দিন। Rules এখনই save করতে পারবেন।
        </div>
      )}

      {/* Stats Grid */}
      {loading ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#6060a0", marginBottom: 24 }}>
          <div className="dots-loader"><div className="dot dot-1"/><div className="dot dot-2"/><div className="dot dot-3"/><div className="dot dot-4"/></div>
          লোড হচ্ছে...
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { l: "Followers",         v: stats?.followers ?? 0,   color: IG },
            { l: "Total DMs",         v: stats?.totalDMs ?? 0,    color: "#833AB4" },
            { l: "আজকের DM",          v: stats?.todayDMs ?? 0,    color: "#FCAF45" },
            { l: "Auto Replies Sent", v: stats?.autoReplies ?? 0, color: "#06b6d4" },
          ].map(s => (
            <div key={s.l} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 20 }}>
              <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8 }}>{s.l}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.v.toLocaleString()}</div>
              <div style={{ fontSize: 11, color: connected ? "#22c55e" : "#6060a0", marginTop: 6 }}>{connected ? "● Live" : "Disconnected"}</div>
            </div>
          ))}
        </div>
      )}

      {/* Toggle Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        {[
          { key: "dm_auto",      label: "Auto DM Reply",         desc: "নতুন DM-এ স্বয়ংক্রিয় উত্তর পাঠান" },
          { key: "story_auto",   label: "Story Reply Automation", desc: "Story reply-এ অটোমেটিক রেসপন্স" },
          { key: "comment_auto", label: "Comment Auto Reply",     desc: "পোস্টের কমেন্টে স্বয়ংক্রিয় উত্তর" },
        ].map(item => (
          <div key={item.key} style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontWeight: 700, color: "white", fontSize: 14 }}>{item.label}</span>
              <Toggle val={settings[item.key] ?? false} onChange={v => saveSetting(item.key, v)} />
            </div>
            <p style={{ color: "#6060a0", fontSize: 13, margin: 0 }}>{item.desc}</p>
            {settings[item.key] && !connected && (
              <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 8 }}>⚠️ Connect করলে active হবে</div>
            )}
          </div>
        ))}
      </div>

      {/* DM Auto-Reply Rules */}
      <div style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontWeight: 700, color: "white", fontSize: 15 }}>📩 DM Auto-Reply Rules</div>
          <button onClick={() => setModal("dm-add")} style={btn()}>+ Add DM Rule</button>
        </div>
        {dmRules.length === 0 ? (
          <div style={{ color: "#4040a0", fontSize: 13, padding: "20px 0", textAlign: "center" }}>এখনো কোনো DM rule নেই। "+ Add DM Rule" দিয়ে যোগ করুন।</div>
        ) : dmRules.map(rule => (
          <div key={rule.id} style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 14, background: "rgba(225,48,108,0.05)", border: "1px solid rgba(225,48,108,0.12)", borderRadius: 10, padding: 14, alignItems: "center", marginBottom: 10 }}>
            <span style={{ background: "rgba(225,48,108,0.15)", color: IG, padding: "4px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, wordBreak: "break-word" }}>/{rule.keyword}</span>
            <span style={{ color: "#a0a0c0", fontSize: 13, wordBreak: "break-word" }}>{rule.reply}</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => { setEditRule(rule); setModal("dm-edit"); }} style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", color: "#a78bfa", padding: "6px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Edit</button>
              <button onClick={() => deleteRule(rule.id, "dm")} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", color: "#ef4444", padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>🗑️</button>
            </div>
          </div>
        ))}
      </div>

      {/* Comment Auto-Reply Rules (new section) */}
      <div style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontWeight: 700, color: "white", fontSize: 15 }}>💬 Comment Auto-Reply Rules</div>
          <button onClick={() => setModal("cmt-add")} style={btn("#833AB4")}>+ Add Comment Rule</button>
        </div>
        <div style={{ fontSize: 12, color: "#5050a0", marginBottom: 14 }}>
          পোস্টে কেউ keyword কমেন্ট করলে স্বয়ংক্রিয় reply পাঠাবে (ManyChat required)
        </div>
        {cmtRules.length === 0 ? (
          <div style={{ color: "#4040a0", fontSize: 13, padding: "20px 0", textAlign: "center" }}>এখনো কোনো comment rule নেই।</div>
        ) : cmtRules.map(rule => (
          <div key={rule.id} style={{ display: "grid", gridTemplateColumns: "1fr 2fr auto", gap: 14, background: "rgba(131,58,180,0.05)", border: "1px solid rgba(131,58,180,0.15)", borderRadius: 10, padding: 14, alignItems: "center", marginBottom: 10 }}>
            <span style={{ background: "rgba(131,58,180,0.15)", color: "#833AB4", padding: "4px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, wordBreak: "break-word" }}>/{rule.keyword}</span>
            <span style={{ color: "#a0a0c0", fontSize: 13, wordBreak: "break-word" }}>{rule.reply}</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => { setEditRule(rule); setModal("cmt-edit"); }} style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", color: "#a78bfa", padding: "6px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Edit</button>
              <button onClick={() => deleteRule(rule.id, "cmt")} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", color: "#ef4444", padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

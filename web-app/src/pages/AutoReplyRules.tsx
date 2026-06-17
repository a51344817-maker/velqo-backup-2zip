import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";

type Platform = "whatsapp" | "facebook" | "instagram";
type FilterTab = "all" | Platform;

interface Rule {
  id: number;
  platform: Platform;
  keyword: string;
  reply: string;
  isActive: boolean;
  createdAt: string | null;
}

const PLATFORM_META: Record<Platform, { label: string; color: string; bg: string; icon: string }> = {
  whatsapp:  { label: "WhatsApp",  color: "#25D366", bg: "rgba(37,211,102,0.12)",  icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" },
  facebook:  { label: "Facebook",  color: "#1877F2", bg: "rgba(24,119,242,0.12)",  icon: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" },
  instagram: { label: "Instagram", color: "#E1306C", bg: "rgba(225,48,108,0.12)",  icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" },
};

const TABS: { key: FilterTab; label: string }[] = [
  { key: "all",       label: "সব Rules" },
  { key: "whatsapp",  label: "WhatsApp" },
  { key: "facebook",  label: "Facebook" },
  { key: "instagram", label: "Instagram" },
];

function PlatformBadge({ platform }: { platform: Platform }) {
  const m = PLATFORM_META[platform];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: m.bg, border: `1px solid ${m.color}44`, borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 600, color: m.color }}>
      <img src={m.icon} alt={m.label} style={{ width: 13, height: 13, objectFit: "contain" }} />
      {m.label}
    </span>
  );
}

interface ModalProps {
  rule: Partial<Rule> | null;
  onSave: (data: { platform: Platform; keyword: string; reply: string }) => void;
  onClose: () => void;
}

function EditModal({ rule, onSave, onClose }: ModalProps) {
  const [platform, setPlatform] = useState<Platform>((rule?.platform as Platform) ?? "whatsapp");
  const [keyword, setKeyword] = useState(rule?.keyword ?? "");
  const [reply, setReply] = useState(rule?.reply ?? "");

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "#0d0d1c", border: "1px solid rgba(139,92,246,0.4)", borderRadius: 18, padding: 32, width: 520, maxWidth: "90vw" }} onClick={e => e.stopPropagation()}>
        <div style={{ fontWeight: 800, color: "white", fontSize: 18, marginBottom: 24 }}>
          {rule?.id ? "Rule Edit করুন" : "নতুন Rule যোগ করুন"}
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8, fontWeight: 600 }}>Platform</div>
          <div style={{ display: "flex", gap: 10 }}>
            {(["whatsapp", "facebook", "instagram"] as Platform[]).map(p => {
              const m = PLATFORM_META[p];
              return (
                <button key={p} onClick={() => setPlatform(p)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "10px 0", borderRadius: 10, border: `2px solid ${platform === p ? m.color : "rgba(139,92,246,0.15)"}`, background: platform === p ? m.bg : "transparent", color: platform === p ? m.color : "#6060a0", cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "all 0.2s" }}>
                  <img src={m.icon} alt={p} style={{ width: 16, height: 16, objectFit: "contain" }} />
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8, fontWeight: 600 }}>Trigger Keyword</div>
          <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="যেমন: দাম কত, price, কোথায় পাবো..." className="input-dark" style={{ width: "100%", boxSizing: "border-box" }} />
          <div style={{ fontSize: 11, color: "#4040a0", marginTop: 6 }}>মেসেজে এই শব্দ থাকলে অটো-রিপ্লাই যাবে</div>
        </div>

        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8, fontWeight: 600 }}>Auto Reply Message</div>
          <textarea value={reply} onChange={e => setReply(e.target.value)} placeholder="যে উত্তর পাঠানো হবে..." rows={4} style={{ width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 10, padding: 14, color: "white", fontSize: 14, resize: "vertical", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ background: "transparent", border: "1px solid rgba(139,92,246,0.3)", color: "#6060a0", padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontSize: 14 }}>বাতিল</button>
          <button onClick={() => { if (keyword.trim() && reply.trim()) onSave({ platform, keyword: keyword.trim(), reply: reply.trim() }); }} style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", color: "white", padding: "10px 28px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
            {rule?.id ? "আপডেট করুন" : "Rule যোগ করুন"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AutoReplyRulesPage() {
  const { user } = useAuth();
  const userId = String(user?.id ?? "");

  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<FilterTab>("all");
  const [modal, setModal] = useState<Partial<Rule> | null>(null);
  const [delConfirm, setDelConfirm] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const fetchRules = async () => {
    if (!userId) return;
    try {
      const r = await fetch(`/api/rules?userId=${userId}`, { credentials: "include" });
      if (r.ok) setRules(await r.json());
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetchRules(); }, [userId]);

  const handleSave = async (data: { platform: Platform; keyword: string; reply: string }) => {
    setSaving(true);
    try {
      const isEdit = modal?.id;
      const url = isEdit ? `/api/rules/${modal.id}` : "/api/rules";
      const method = isEdit ? "PUT" : "POST";
      const r = await fetch(url, {
        method, credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...data }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setModal(null);
      fetchRules();
      toast.success(isEdit ? "Rule সফলভাবে আপডেট হয়েছে ✓" : "নতুন Rule তৈরি হয়েছে ✓");
    } catch (e: any) {
      toast.error(e.message ?? "Rule সংরক্ষণ ব্যর্থ হয়েছে");
    } finally { setSaving(false); }
  };

  const handleToggle = async (id: number) => {
    try {
      const r = await fetch(`/api/rules/${id}/toggle`, {
        method: "PATCH", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      if (r.ok) {
        const updated: Rule = await r.json();
        setRules(rs => rs.map(r => r.id === id ? updated : r));
      }
    } catch {}
  };

  const handleDelete = async (id: number) => {
    try {
      await fetch(`/api/rules/${id}`, {
        method: "DELETE", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      setRules(rs => rs.filter(r => r.id !== id));
      setDelConfirm(null);
    } catch {}
  };

  const filtered = tab === "all" ? rules : rules.filter(r => r.platform === tab);

  const counts = {
    all: rules.length,
    whatsapp: rules.filter(r => r.platform === "whatsapp").length,
    facebook: rules.filter(r => r.platform === "facebook").length,
    instagram: rules.filter(r => r.platform === "instagram").length,
  };

  return (
    <DashboardLayout title="Auto Reply Rules">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h2 style={{ color: "white", fontWeight: 800, fontSize: 22, margin: 0 }}>Auto Reply Rules</h2>
          <p style={{ color: "#6060a0", fontSize: 13, marginTop: 4 }}>WhatsApp, Facebook ও Instagram এর জন্য keyword-based auto-reply rules manage করুন</p>
        </div>
        <button onClick={() => setModal({})} style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", color: "white", padding: "12px 24px", borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
          ＋ নতুন Rule
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { label: "মোট Rules",    value: counts.all,       color: "#8b5cf6", icon: "⚡" },
          { label: "WhatsApp",     value: counts.whatsapp,  color: "#25D366", icon: "💬" },
          { label: "Facebook",     value: counts.facebook,  color: "#1877F2", icon: "📘" },
          { label: "Instagram",    value: counts.instagram, color: "#E1306C", icon: "📸" },
        ].map(s => (
          <div key={s.label} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div>
              <div style={{ fontSize: 11, color: "#6060a0" }}>{s.label}</div>
              <div style={{ fontSize: 20 }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{ background: tab === t.key ? "rgba(139,92,246,0.15)" : "transparent", border: `1px solid ${tab === t.key ? "rgba(139,92,246,0.5)" : "rgba(139,92,246,0.15)"}`, borderRadius: 10, padding: "8px 18px", color: tab === t.key ? "#a78bfa" : "#6060a0", cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6 }}>
            {t.label}
            <span style={{ background: "rgba(139,92,246,0.2)", borderRadius: 20, padding: "1px 8px", fontSize: 11, color: "#a78bfa" }}>{counts[t.key]}</span>
          </button>
        ))}
      </div>

      {/* Rules list */}
      {loading ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12, color: "#6060a0", padding: 40, justifyContent: "center" }}>
          <div className="dots-loader"><div className="dot dot-1"/><div className="dot dot-2"/><div className="dot dot-3"/><div className="dot dot-4"/></div>
          Rules লোড হচ্ছে...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ background: "rgba(15,15,26,0.9)", border: "1px dashed rgba(139,92,246,0.25)", borderRadius: 16, padding: 60, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
          <div style={{ color: "white", fontWeight: 700, fontSize: 18, marginBottom: 8 }}>কোনো Rule নেই</div>
          <div style={{ color: "#6060a0", fontSize: 14, marginBottom: 24 }}>
            {tab === "all" ? "এখনো কোনো auto-reply rule তৈরি হয়নি।" : `${PLATFORM_META[tab as Platform]?.label} এর জন্য কোনো rule নেই।`}
          </div>
          <button onClick={() => setModal(tab !== "all" ? { platform: tab as Platform } : {})} style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", color: "white", padding: "12px 28px", borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
            ＋ প্রথম Rule তৈরি করুন
          </button>
        </div>
      ) : (
        <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 16, overflow: "hidden" }}>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.8fr 2.5fr 90px 120px", gap: 16, padding: "14px 22px", background: "rgba(139,92,246,0.06)", borderBottom: "1px solid rgba(139,92,246,0.12)", fontSize: 11, fontWeight: 700, color: "#5050a0", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            <span>Platform</span>
            <span>Keyword</span>
            <span>Auto Reply</span>
            <span style={{ textAlign: "center" }}>Status</span>
            <span style={{ textAlign: "center" }}>Actions</span>
          </div>

          {filtered.map((rule, i) => {
            const m = PLATFORM_META[rule.platform];
            return (
              <div key={rule.id} style={{ display: "grid", gridTemplateColumns: "1fr 1.8fr 2.5fr 90px 120px", gap: 16, padding: "16px 22px", borderBottom: i < filtered.length - 1 ? "1px solid rgba(139,92,246,0.08)" : "none", alignItems: "center", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(139,92,246,0.04)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>

                <PlatformBadge platform={rule.platform} />

                <div style={{ color: "white", fontWeight: 600, fontSize: 14 }}>
                  <span style={{ background: `${m.color}18`, border: `1px solid ${m.color}33`, borderRadius: 6, padding: "3px 10px", fontSize: 13 }}>
                    {rule.keyword}
                  </span>
                </div>

                <div style={{ color: "#8080b0", fontSize: 13, lineHeight: 1.5, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>
                  {rule.reply}
                </div>

                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div onClick={() => handleToggle(rule.id)} title={rule.isActive ? "চালু আছে — বন্ধ করতে click করুন" : "বন্ধ আছে — চালু করতে click করুন"}
                    style={{ width: 44, height: 24, borderRadius: 12, background: rule.isActive ? m.color : "rgba(139,92,246,0.15)", cursor: "pointer", position: "relative", transition: "background 0.3s", flexShrink: 0 }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: rule.isActive ? 23 : 3, transition: "left 0.3s", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }} />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                  <button onClick={() => setModal(rule)} title="Edit" style={{ background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.25)", color: "#a78bfa", width: 34, height: 34, borderRadius: 8, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>✏️</button>
                  <button onClick={() => setDelConfirm(rule.id)} title="Delete" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", color: "#ef4444", width: 34, height: 34, borderRadius: 8, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>🗑️</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      {modal !== null && (
        <EditModal rule={modal} onSave={handleSave} onClose={() => setModal(null)} />
      )}

      {/* Delete confirm */}
      {delConfirm !== null && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setDelConfirm(null)}>
          <div style={{ background: "#0d0d1c", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 16, padding: 32, width: 380, textAlign: "center" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🗑️</div>
            <div style={{ fontWeight: 700, color: "white", fontSize: 18, marginBottom: 8 }}>Rule মুছে ফেলবেন?</div>
            <div style={{ color: "#6060a0", fontSize: 14, marginBottom: 28 }}>এটি পূর্বাবস্থায় ফেরানো যাবে না।</div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button onClick={() => setDelConfirm(null)} style={{ background: "transparent", border: "1px solid rgba(139,92,246,0.3)", color: "#6060a0", padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontSize: 14 }}>বাতিল</button>
              <button onClick={() => handleDelete(delConfirm)} style={{ background: "linear-gradient(135deg,#dc2626,#b91c1c)", border: "none", color: "white", padding: "10px 24px", borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>হ্যাঁ, Delete করুন</button>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </DashboardLayout>
  );
}

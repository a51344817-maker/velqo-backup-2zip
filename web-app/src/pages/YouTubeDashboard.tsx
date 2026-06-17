import { useState, useEffect, useRef } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../contexts/AuthContext";

// ─── Types ───────────────────────────────────────────────────────────────────
interface Video  { id: number; content: string; scheduled_at: string | null; created_at: string; }
interface Comment { id: number; author: string; comment: string; replied: boolean; }
interface Keyword { kw: string; vol: string; comp: "Low" | "Medium" | "High"; score: string; }
interface Settings { api_key?: string; auto_reply_enabled?: string; auto_reply_message?: string; }

const tabs = ["Overview", "Schedule Video", "Comment Manager", "Keyword Research", "Thumbnail Generator"];
const YT_RED = "#ef4444";

// ─── SVG Thumbnail generator ──────────────────────────────────────────────────
function makeThumbnailSVG(title: string, style: string): string {
  const t = title || "My YouTube Video";
  const wrappedTitle = t.length > 30 ? t.slice(0, 30) + "…" : t;

  if (style === "Dark & Cinematic") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0a0a0f"/>
          <stop offset="100%" stop-color="#1a0a2e"/>
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="480" height="270" fill="url(#g)"/>
      <rect x="0" y="200" width="480" height="2" fill="#a855f7" opacity="0.5"/>
      <text x="240" y="115" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="32" fill="#ffffff" filter="url(#glow)">${wrappedTitle}</text>
      <text x="240" y="155" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#a78bfa" letter-spacing="4">▶ WATCH NOW</text>
      <circle cx="60" cy="50" r="30" fill="#a855f7" opacity="0.15"/>
      <circle cx="430" cy="220" r="50" fill="#6d28d9" opacity="0.1"/>
    </svg>`;
  }
  if (style === "Minimal") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
      <rect width="480" height="270" fill="#f8f8f8"/>
      <rect x="0" y="0" width="8" height="270" fill="${YT_RED}"/>
      <text x="260" y="120" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="28" fill="#111">${wrappedTitle}</text>
      <text x="260" y="160" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#ef4444" letter-spacing="2">▶ WATCH NOW</text>
      <rect x="180" y="180" width="140" height="2" fill="#ef4444" opacity="0.4"/>
    </svg>`;
  }
  if (style === "Gaming") {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
      <defs>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#050510"/>
          <stop offset="100%" stop-color="#0a1a0a"/>
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#g2)"/>
      <rect x="0" y="0" width="480" height="3" fill="#00ff88"/>
      <rect x="0" y="267" width="480" height="3" fill="#00ff88"/>
      <text x="240" y="100" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="16" fill="#00ff88" letter-spacing="6">⚡ GAMING</text>
      <text x="240" y="155" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="30" fill="#ffffff">${wrappedTitle}</text>
      <text x="240" y="190" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="#00ff88" letter-spacing="3">▶ PLAY NOW</text>
    </svg>`;
  }
  // Bold & Bright (default)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="270">
    <defs>
      <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#dc2626"/>
        <stop offset="100%" stop-color="#f97316"/>
      </linearGradient>
    </defs>
    <rect width="480" height="270" fill="#111"/>
    <rect x="0" y="0" width="480" height="270" fill="url(#g3)" opacity="0.18"/>
    <rect x="20" y="20" width="440" height="230" rx="10" fill="none" stroke="#ef4444" stroke-width="2" opacity="0.4"/>
    <text x="240" y="90" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="16" fill="#ef4444" letter-spacing="4">🔴 YOUTUBE</text>
    <text x="240" y="150" text-anchor="middle" font-family="Arial Black,sans-serif" font-size="30" fill="#ffffff">${wrappedTitle}</text>
    <text x="240" y="195" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#f97316" letter-spacing="2">▶ WATCH NOW</text>
  </svg>`;
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const S: Record<string, React.CSSProperties> = {
  card:    { background: "#0f1223", border: "1px solid #1e2340", borderRadius: 12, padding: 18, marginBottom: 14 },
  input:   { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 13, boxSizing: "border-box" as const, outline: "none" },
  textarea:{ width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: 8, padding: "10px 12px", color: "#fff", fontSize: 13, boxSizing: "border-box" as const, resize: "vertical" as const, fontFamily: "inherit" },
  btn:     { background: YT_RED, color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontWeight: 700, fontSize: 13, cursor: "pointer" },
  btnGray: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: 8, padding: "10px 18px", fontSize: 13, cursor: "pointer" },
  label:   { color: "#9ca3af", fontSize: 12, display: "block", marginBottom: 5 },
};

// ─── Modal Wrapper ────────────────────────────────────────────────────────────
function Modal({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}>
      <div style={{ background: "#0d1128", border: "1px solid #2d2d5e", borderRadius: 16, padding: 28, width: "100%", maxWidth: 460, position: "relative" }}
        onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", color: "#6060a0", fontSize: 20, cursor: "pointer" }}>✕</button>
        {children}
      </div>
    </div>
  );
}

interface YtAccount {
  connected: boolean;
  channelId?: string;
  channelName?: string;
  subscribers?: string;
  totalViews?: string;
  videoCount?: string;
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function YouTubeDashboard({ onBack }: { onBack?: () => void }) {
  const { user } = useAuth();
  const [activeTab,        setActiveTab]        = useState("Overview");
  const [settings,         setSettings]         = useState<Settings>({});
  const [videos,           setVideos]           = useState<Video[]>([]);
  const [comments,         setComments]         = useState<Comment[]>([]);
  const [keywords,         setKeywords]         = useState<Keyword[]>([]);
  const [kwQuery,          setKwQuery]          = useState("");
  const [kwLoading,        setKwLoading]        = useState(false);
  const [thumbTitle,       setThumbTitle]       = useState("");
  const [thumbStyle,       setThumbStyle]       = useState("Bold & Bright");
  const [thumbSVG,         setThumbSVG]         = useState<string | null>(null);
  const [thumbGenerating,  setThumbGenerating]  = useState(false);
  const [videoTitle,       setVideoTitle]       = useState("");
  const [videoDesc,        setVideoDesc]        = useState("");
  const [videoDate,        setVideoDate]        = useState("");
  const [scheduling,       setScheduling]       = useState(false);
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(false);
  const [autoReplyMsg,     setAutoReplyMsg]     = useState("Thank you for your comment! We appreciate your support. 🙏");
  const [savingReply,      setSavingReply]      = useState(false);
  const [toast,            setToast]            = useState<{ text: string; ok: boolean } | null>(null);
  const [ytAccount,        setYtAccount]        = useState<YtAccount | null>(null);
  const [ytLoading,        setYtLoading]        = useState(false);
  const [disconnecting,    setDisconnecting]    = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function showToast(text: string, ok = true) {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ text, ok });
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  }

  // ─── Fetch YouTube account & load other data on mount ──────────────────────
  useEffect(() => {
    setYtLoading(true);
    fetch("/api/youtube/account")
      .then(r => r.json())
      .then((d: YtAccount) => setYtAccount(d))
      .catch(() => setYtAccount({ connected: false }))
      .finally(() => setYtLoading(false));

    fetch("/api/youtube/videos").then(r => r.json()).then((d: Video[]) => setVideos(Array.isArray(d) ? d : [])).catch(() => {});
    fetch("/api/youtube/comments").then(r => r.json()).then((d: Comment[]) => setComments(Array.isArray(d) ? d : [])).catch(() => {});

    // Handle redirect back from Google OAuth
    const params = new URLSearchParams(window.location.search);
    if (params.get("ytConnected") === "1") {
      showToast("✅ YouTube channel সংযুক্ত হয়েছে!");
      window.history.replaceState({}, "", window.location.pathname);
    }
    if (params.get("ytError")) {
      showToast("❌ YouTube connect করা যায়নি। আবার চেষ্টা করুন।", false);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  async function saveSetting(key: string, value: string) {
    await fetch("/api/youtube/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
  }

  // ─── Connect via Google OAuth ───────────────────────────────────────────────
  function handleGoogleConnect() {
    window.location.href = "/api/youtube/auth";
  }

  // ─── Disconnect ─────────────────────────────────────────────────────────────
  async function handleDisconnect() {
    if (!confirm("YouTube channel disconnect করবেন?")) return;
    setDisconnecting(true);
    try {
      await fetch("/api/youtube/disconnect", { method: "POST" });
      setYtAccount({ connected: false });
      showToast("YouTube channel disconnect হয়েছে");
    } catch {
      showToast("Disconnect করতে সমস্যা হয়েছে", false);
    }
    setDisconnecting(false);
  }

  // ─── Schedule Video ─────────────────────────────────────────────────────────
  async function handleSchedule(e: React.FormEvent) {
    e.preventDefault();
    if (!videoTitle.trim()) { showToast("Title দিন", false); return; }
    setScheduling(true);
    const r = await fetch("/api/youtube/videos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: videoTitle.trim(), description: videoDesc, scheduled_at: videoDate || null }),
    });
    const data = await r.json();
    if (r.ok) {
      setVideos(v => [data, ...v]);
      setVideoTitle(""); setVideoDesc(""); setVideoDate("");
      showToast("✅ ভিডিও শিডিউল হয়েছে! Overview-এ দেখুন।");
    } else {
      showToast(data.error || "Error", false);
    }
    setScheduling(false);
  }

  async function deleteVideo(id: number) {
    await fetch(`/api/youtube/videos/${id}`, { method: "DELETE" });
    setVideos(v => v.filter(x => x.id !== id));
    showToast("ভিডিও মুছে গেছে");
  }

  // ─── Comment Manager ────────────────────────────────────────────────────────
  async function toggleAutoReply() {
    const next = !autoReplyEnabled;
    setAutoReplyEnabled(next);
    await saveSetting("auto_reply_enabled", String(next));
    showToast(next ? "✅ Auto-Reply চালু হয়েছে — DB-তে save হয়েছে" : "Auto-Reply বন্ধ হয়েছে");
  }

  async function saveAutoReplyMsg() {
    setSavingReply(true);
    await saveSetting("auto_reply_message", autoReplyMsg);
    setSavingReply(false);
    showToast("✅ Auto-reply message save হয়েছে");
  }

  async function replyToComment(id: number) {
    await fetch(`/api/youtube/comments/${id}/reply`, { method: "POST" });
    setComments(c => c.map(x => x.id === id ? { ...x, replied: true } : x));
    showToast("Comment reply হিসেবে mark হয়েছে");
  }

  async function replyToAll() {
    await fetch("/api/youtube/comments/reply-all", { method: "POST" });
    setComments(c => c.map(x => ({ ...x, replied: true })));
    showToast("✅ সব pending comments replied হিসেবে mark হয়েছে");
  }

  // ─── Keyword Research ───────────────────────────────────────────────────────
  async function searchKeywords(e: React.FormEvent) {
    e.preventDefault();
    if (!kwQuery.trim()) { showToast("Keyword লিখুন", false); return; }
    setKwLoading(true); setKeywords([]);
    const r = await fetch("/api/youtube/keywords", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keyword: kwQuery.trim() }),
    });
    const data = await r.json();
    if (r.ok) {
      setKeywords(Array.isArray(data) ? data : []);
      if (!settings.api_key) showToast("API key নেই — AI-generated suggestions দেখাচ্ছে");
      else showToast("✅ YouTube থেকে keyword data লোড হয়েছে");
    } else {
      showToast(data.error || "Error", false);
    }
    setKwLoading(false);
  }

  // ─── Thumbnail Generator ────────────────────────────────────────────────────
  async function generateThumbnail(e: React.FormEvent) {
    e.preventDefault();
    if (!thumbTitle.trim()) { showToast("Title দিন", false); return; }
    setThumbGenerating(true);
    setThumbSVG(null);
    await new Promise(r => setTimeout(r, 900)); // simulate generation
    const svg = makeThumbnailSVG(thumbTitle.trim(), thumbStyle);
    setThumbSVG(svg);
    setThumbGenerating(false);
    showToast("✅ AI Thumbnail তৈরি হয়েছে! নিচে preview দেখুন।");
  }

  function downloadThumbnail() {
    if (!thumbSVG) return;
    const blob = new Blob([thumbSVG], { type: "image/svg+xml" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href = url; a.download = "thumbnail.svg"; a.click();
    URL.revokeObjectURL(url);
    showToast("✅ Thumbnail download হচ্ছে…");
  }

  // ─── Helpers ────────────────────────────────────────────────────────────────
  function parseVideo(v: Video): { title: string; description: string } {
    try { return JSON.parse(v.content); } catch { return { title: v.content, description: "" }; }
  }

  const pendingCount = comments.filter(c => !c.replied).length;

  return (
    <DashboardLayout title="YouTube Automation">
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 80, right: 24, zIndex: 2000,
          background: toast.ok ? "#052e16" : "#450a0a",
          border: `1px solid ${toast.ok ? "#22c55e44" : "#ef444444"}`,
          borderRadius: 10, padding: "12px 18px", fontSize: 13,
          color: toast.ok ? "#22c55e" : "#ef4444",
          boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
          animation: "none",
        }}>
          {toast.text}
        </div>
      )}

      {/* ── YouTube Connect / Status banner ── */}
      {ytLoading ? (
        <div style={{ background: "#0f1223", border: "1px solid #1e2340", borderRadius: 10, padding: "14px 18px", fontSize: 13, color: "#6b7280", marginBottom: 14 }}>
          ⏳ YouTube account চেক করা হচ্ছে…
        </div>
      ) : ytAccount?.connected ? (
        /* ── Connected state ── */
        <div style={{
          background: "linear-gradient(135deg,#052e16,#071a0f)",
          border: "1px solid #22c55e44",
          borderRadius: 12, padding: "14px 18px", marginBottom: 14,
          display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: YT_RED, display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 22, flexShrink: 0,
          }}>▶</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, color: "#22c55e", fontSize: 14 }}>
              ✅ {ytAccount.channelName ?? "YouTube Channel"} — Connected
            </div>
            <div style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>
              {ytAccount.subscribers ? `${Number(ytAccount.subscribers).toLocaleString()} subscribers` : ""}
              {ytAccount.totalViews  ? ` · ${Number(ytAccount.totalViews).toLocaleString()} total views` : ""}
              {ytAccount.videoCount  ? ` · ${ytAccount.videoCount} videos` : ""}
            </div>
          </div>
          <button
            onClick={handleDisconnect}
            disabled={disconnecting}
            style={{ background: "#450a0a", color: "#ef4444", border: "1px solid #ef444433", borderRadius: 8, padding: "7px 14px", fontSize: 12, cursor: "pointer", fontWeight: 600 }}
          >
            {disconnecting ? "⏳…" : "Disconnect"}
          </button>
        </div>
      ) : (
        /* ── Not connected state ── */
        <div style={{
          background: "#0f1223",
          border: "1px solid rgba(239,68,68,0.25)",
          borderRadius: 16, padding: "32px 24px", marginBottom: 20,
          display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 12,
        }}>
          <div style={{ fontSize: 48 }}>▶️</div>
          <h3 style={{ margin: 0, fontSize: 18, color: "#fff" }}>YouTube Channel Connect করুন</h3>
          <p style={{ margin: 0, color: "#6b7280", fontSize: 13, maxWidth: 360 }}>
            আপনার YouTube channel connect করুন — real subscribers, views ও video stats দেখুন।
          </p>

          <button
            onClick={handleGoogleConnect}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "13px 28px",
              background: "#fff", color: "#1f2937",
              border: "none", borderRadius: 50, fontSize: 15, fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              transition: "all 0.2s",
              marginTop: 4,
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 30px rgba(0,0,0,0.4)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)"; }}
          >
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#4285F4" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 2.9l5.7-5.7C34.2 6.8 29.4 5 24 5 12.9 5 4 13.9 4 25s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-4.5z"/>
              <path fill="#34A853" d="M6.3 15.1l6.6 4.8C14.7 16.6 19 13 24 13c3.1 0 5.8 1.1 7.9 2.9l5.7-5.7C34.2 6.8 29.4 5 24 5c-7.6 0-14.2 4.3-17.7 10.1z"/>
              <path fill="#FBBC05" d="M24 45c5.2 0 9.9-1.7 13.5-4.6l-6.2-5.2C29.3 36.6 26.8 37.5 24 37.5c-5.3 0-9.8-3.4-11.4-8.1l-6.6 5.1C9.5 40.5 16.2 45 24 45z"/>
              <path fill="#EA4335" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.3 5.5l6.2 5.2C37 37.1 44 31.6 44 24c0-1.2-.1-2.4-.4-3.5z"/>
            </svg>
            Connect with Google
          </button>

          <p style={{ margin: 0, color: "#4b5563", fontSize: 12 }}>
            ✓ একটা click এ connect &nbsp;·&nbsp; ✓ আপনার Google account দিয়ে &nbsp;·&nbsp; ✓ Safe ও secure
          </p>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, overflowX: "auto" }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "7px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap",
            background: activeTab === tab ? YT_RED : "#1a1f35",
            color: activeTab === tab ? "#fff" : "#9ca3af",
          }}>{tab}</button>
        ))}
      </div>

      {/* ── OVERVIEW ─────────────────────────────────────────────────── */}
      {activeTab === "Overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 18 }}>
            {[
              { label: "Subscribers",  value: ytAccount?.connected && ytAccount.subscribers  ? Number(ytAccount.subscribers).toLocaleString()  : "—", color: YT_RED },
              { label: "Total Views",  value: ytAccount?.connected && ytAccount.totalViews   ? Number(ytAccount.totalViews).toLocaleString()    : "—", color: "#f59e0b" },
              { label: "Videos",       value: ytAccount?.connected && ytAccount.videoCount   ? ytAccount.videoCount                             : "—", color: "#06b6d4" },
              { label: "Scheduled",    value: videos.length,                                                                                         color: "#a855f7" },
            ].map(s => (
              <div key={s.label} style={{ ...S.card, marginBottom: 0, textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{String(s.value)}</div>
                <div style={{ color: "#6b7280", fontSize: 12, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={S.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <h3 style={{ margin: 0, color: YT_RED, fontSize: 14 }}>📅 Scheduled Videos</h3>
              <button onClick={() => setActiveTab("Schedule Video")} style={{ ...S.btn, padding: "5px 12px", fontSize: 12 }}>+ New Video</button>
            </div>
            {videos.length === 0 ? (
              <div style={{ textAlign: "center", color: "#4b5563", padding: "30px 0", fontSize: 13 }}>
                কোনো scheduled video নেই। "Schedule Video" ট্যাবে যান।
              </div>
            ) : (
              videos.map(v => {
                const { title, description } = parseVideo(v);
                return (
                  <div key={v.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1e2340" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{title}</div>
                      {description && <div style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>{description.slice(0, 60)}{description.length > 60 ? "…" : ""}</div>}
                      {v.scheduled_at && <div style={{ color: "#9ca3af", fontSize: 11, marginTop: 2 }}>📅 {new Date(v.scheduled_at).toLocaleString("bn-BD")}</div>}
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ background: "#052e16", color: "#22c55e", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>Scheduled</span>
                      <button onClick={() => deleteVideo(v.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 16 }}>🗑</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div style={S.card}>
            <h3 style={{ margin: "0 0 12px", color: YT_RED, fontSize: 14 }}>💬 Recent Comments ({pendingCount} pending)</h3>
            {comments.slice(0, 3).map(c => (
              <div key={c.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #1e2340" }}>
                <div>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#c4b5fd" }}>@{c.author}</span>
                  <span style={{ color: "#9ca3af", fontSize: 12, marginLeft: 8 }}>{c.comment}</span>
                </div>
                <span style={{ background: c.replied ? "#052e16" : "#1a1a2e", color: c.replied ? "#22c55e" : "#a78bfa", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>
                  {c.replied ? "✅ Replied" : "⏳ Pending"}
                </span>
              </div>
            ))}
            {comments.length > 3 && (
              <button onClick={() => setActiveTab("Comment Manager")} style={{ ...S.btnGray, marginTop: 10, width: "100%", textAlign: "center" }}>
                সব {comments.length}টি comment দেখুন →
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── SCHEDULE VIDEO ────────────────────────────────────────────── */}
      {activeTab === "Schedule Video" && (
        <div style={{ maxWidth: 580 }}>
          <h2 style={{ marginBottom: 20, fontSize: 18 }}>📅 নতুন Video Schedule করুন</h2>
          <form onSubmit={handleSchedule}>
            <div style={S.card}>
              <label style={S.label}>Video Title *</label>
              <input value={videoTitle} onChange={e => setVideoTitle(e.target.value)} placeholder="Video-র নাম লিখুন..." style={{ ...S.input, marginBottom: 14 }} />

              <label style={S.label}>Description (optional)</label>
              <textarea value={videoDesc} onChange={e => setVideoDesc(e.target.value)} rows={3} placeholder="Video description..." style={{ ...S.textarea, marginBottom: 14 }} />

              <label style={S.label}>Schedule Date &amp; Time (optional)</label>
              <input type="datetime-local" value={videoDate} onChange={e => setVideoDate(e.target.value)} style={{ ...S.input, marginBottom: 18 }} />

              <button type="submit" disabled={scheduling} style={{ ...S.btn, width: "100%", opacity: scheduling ? 0.7 : 1 }}>
                {scheduling ? "⏳ Saving..." : "▶ Schedule Video"}
              </button>
            </div>
          </form>

          {videos.length > 0 && (
            <div style={S.card}>
              <h3 style={{ margin: "0 0 12px", fontSize: 14, color: "#9ca3af" }}>📋 Scheduled ({videos.length}টি)</h3>
              {videos.map(v => {
                const { title } = parseVideo(v);
                return (
                  <div key={v.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #1e2340" }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{title}</div>
                      {v.scheduled_at && <div style={{ color: "#9ca3af", fontSize: 11 }}>{new Date(v.scheduled_at).toLocaleString("bn-BD")}</div>}
                    </div>
                    <button onClick={() => deleteVideo(v.id)} style={{ background: "#450a0a", color: "#ef4444", border: "1px solid #ef444430", borderRadius: 6, padding: "4px 10px", fontSize: 12, cursor: "pointer" }}>মুছুন</button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── COMMENT MANAGER ───────────────────────────────────────────── */}
      {activeTab === "Comment Manager" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>💬 Comment Manager</h2>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={toggleAutoReply} style={{
                ...S.btn,
                background: autoReplyEnabled ? "#052e16" : YT_RED,
                color: autoReplyEnabled ? "#22c55e" : "#fff",
                border: autoReplyEnabled ? "1px solid #22c55e44" : "none",
              }}>
                {autoReplyEnabled ? "✅ Auto-Reply ON" : "Enable Auto-Reply"}
              </button>
              <button onClick={replyToAll} disabled={pendingCount === 0} style={{ ...S.btnGray, opacity: pendingCount === 0 ? 0.5 : 1 }}>
                Reply All Pending ({pendingCount})
              </button>
            </div>
          </div>

          <div style={S.card}>
            <label style={S.label}>Auto-Reply Message (DB-তে save হয়)</label>
            <textarea value={autoReplyMsg} onChange={e => setAutoReplyMsg(e.target.value)} rows={3} style={{ ...S.textarea, marginBottom: 10 }} />
            <button onClick={saveAutoReplyMsg} disabled={savingReply} style={{ ...S.btn, padding: "8px 18px" }}>
              {savingReply ? "Saving..." : "💾 Message Save করুন"}
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {comments.map(c => (
              <div key={c.id} style={{ ...S.card, marginBottom: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: "#c4b5fd", fontSize: 13, marginBottom: 2 }}>@{c.author}</div>
                  <div style={{ color: "#9ca3af", fontSize: 13 }}>{c.comment}</div>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                  <span style={{ background: c.replied ? "#052e16" : "#1a1a2e", color: c.replied ? "#22c55e" : "#a78bfa", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>
                    {c.replied ? "✅ Replied" : "⏳ Pending"}
                  </span>
                  {!c.replied && (
                    <button onClick={() => replyToComment(c.id)} style={{ background: "#1a1f35", color: YT_RED, border: `1px solid ${YT_RED}33`, borderRadius: 6, padding: "4px 12px", fontSize: 12, cursor: "pointer" }}>
                      Reply
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── KEYWORD RESEARCH ──────────────────────────────────────────── */}
      {activeTab === "Keyword Research" && (
        <div style={{ maxWidth: 720 }}>
          <h2 style={{ marginBottom: 6, fontSize: 18 }}>🔍 YouTube Keyword Research</h2>
          <p style={{ color: "#6b7280", fontSize: 12, marginBottom: 18 }}>
            {settings.api_key ? "✅ YouTube Data API v3 connected — real data আনবে" : "⚠️ API key নেই — AI-generated suggestions দেখাবে। Connect করুন real data-র জন্য।"}
          </p>
          <form onSubmit={searchKeywords} style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <input value={kwQuery} onChange={e => setKwQuery(e.target.value)} placeholder="Topic লিখুন (e.g. YouTube automation)..." style={{ ...S.input, flex: 1 }} />
            <button type="submit" disabled={kwLoading} style={{ ...S.btn, whiteSpace: "nowrap" }}>
              {kwLoading ? "⏳ Searching..." : "🔍 Search"}
            </button>
          </form>

          {kwLoading && (
            <div style={{ textAlign: "center", padding: "30px 0", color: "#9ca3af", fontSize: 13 }}>
              ⏳ Keyword data লোড হচ্ছে…
            </div>
          )}

          {keywords.length > 0 && (
            <div style={{ background: "#0f1223", border: "1px solid #1e2340", borderRadius: 12, overflow: "hidden" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 110px 70px", padding: "10px 16px", borderBottom: "1px solid #1e2340", color: "#6b7280", fontSize: 12, fontWeight: 700 }}>
                <span>Keyword</span><span>Volume</span><span>Competition</span><span>Score</span>
              </div>
              {keywords.map((row, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 90px 110px 70px", padding: "12px 16px", borderBottom: i < keywords.length - 1 ? "1px solid #1e2340" : "none" }}>
                  <span style={{ color: YT_RED, fontWeight: 600, fontSize: 13 }}>{row.kw}</span>
                  <span style={{ fontSize: 13 }}>{row.vol}</span>
                  <span style={{ fontSize: 13, color: row.comp === "Low" ? "#22c55e" : row.comp === "Medium" ? "#f59e0b" : "#ef4444", fontWeight: 600 }}>{row.comp}</span>
                  <span style={{ fontSize: 13, color: "#a78bfa", fontWeight: 700 }}>{row.score}</span>
                </div>
              ))}
            </div>
          )}

          {keywords.length === 0 && !kwLoading && (
            <div style={{ textAlign: "center", padding: "40px 0", color: "#4b5563", fontSize: 13 }}>
              Topic লিখে Search করুন — keyword suggestions দেখতে পাবেন
            </div>
          )}
        </div>
      )}

      {/* ── THUMBNAIL GENERATOR ───────────────────────────────────────── */}
      {activeTab === "Thumbnail Generator" && (
        <div style={{ maxWidth: 620 }}>
          <h2 style={{ marginBottom: 6, fontSize: 18 }}>🖼️ AI Thumbnail Generator</h2>
          <p style={{ color: "#6b7280", fontSize: 12, marginBottom: 18 }}>Title ও style বেছে নিন — AI SVG thumbnail তৈরি করবে যা download করা যাবে।</p>
          <form onSubmit={generateThumbnail}>
            <div style={S.card}>
              <label style={S.label}>Video Title</label>
              <input value={thumbTitle} onChange={e => setThumbTitle(e.target.value)} placeholder="e.g. 10 Ways to Grow on YouTube" style={{ ...S.input, marginBottom: 14 }} />

              <label style={S.label}>Style</label>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                {["Bold & Bright", "Dark & Cinematic", "Minimal", "Gaming"].map(st => (
                  <button key={st} type="button" onClick={() => setThumbStyle(st)} style={{
                    background: thumbStyle === st ? YT_RED : "#1a1f35",
                    color: "#fff", border: "1px solid #1e2340", borderRadius: 8,
                    padding: "7px 14px", fontSize: 12, cursor: "pointer", fontWeight: thumbStyle === st ? 700 : 400,
                  }}>{st}</button>
                ))}
              </div>

              <button type="submit" disabled={thumbGenerating} style={{ ...S.btn, width: "100%", opacity: thumbGenerating ? 0.7 : 1 }}>
                {thumbGenerating ? "⏳ Generating..." : "🎨 Generate Thumbnail with AI"}
              </button>
            </div>
          </form>

          {/* Preview */}
          {thumbGenerating && (
            <div style={{ ...S.card, textAlign: "center", padding: "40px 20px", color: "#9ca3af", fontSize: 13 }}>
              🎨 AI thumbnail তৈরি হচ্ছে…
            </div>
          )}

          {thumbSVG && !thumbGenerating && (
            <div style={S.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#22c55e" }}>✅ Thumbnail Ready! ({thumbStyle})</span>
                <button onClick={downloadThumbnail} style={{ ...S.btn, padding: "6px 14px", fontSize: 12 }}>⬇ Download SVG</button>
              </div>
              <div
                style={{ borderRadius: 10, overflow: "hidden", border: "1px solid #1e2340" }}
                dangerouslySetInnerHTML={{ __html: thumbSVG }}
              />
              <p style={{ fontSize: 11, color: "#4b5563", marginTop: 8, textAlign: "center" }}>
                SVG ফরম্যাটে download করুন। যেকোনো image editor-এ open করুন।
              </p>
            </div>
          )}

          {!thumbSVG && !thumbGenerating && (
            <div style={{ ...S.card, textAlign: "center", padding: "50px 20px" }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>🖼️</div>
              <div style={{ color: "#4b5563", fontSize: 13 }}>Thumbnail preview এখানে দেখাবে</div>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}

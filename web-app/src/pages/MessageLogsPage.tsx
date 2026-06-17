import { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../components/DashboardLayout";

type Platform = "all" | "whatsapp" | "facebook" | "instagram";

interface MessageLog {
  id: number;
  userId: string;
  platform: string;
  fromNumber: string | null;
  senderName: string | null;
  message: string | null;
  reply: string | null;
  createdAt: string | null;
}

const PLATFORM_META: Record<string, { label: string; color: string; icon: string; bg: string }> = {
  whatsapp:  { label: "WhatsApp",  color: "#25d366", icon: "💬", bg: "rgba(37,211,102,0.12)" },
  facebook:  { label: "Facebook",  color: "#1877f2", icon: "📘", bg: "rgba(24,119,242,0.12)" },
  instagram: { label: "Instagram", color: "#e1306c", icon: "📸", bg: "rgba(225,48,108,0.12)" },
};

const MOCK_LOGS: MessageLog[] = [
  { id: 1, userId: "1", platform: "whatsapp",  fromNumber: "+8801712345678", senderName: "রফিকুল ইসলাম",   message: "ভাই অর্ডার কোথায়?",          reply: "আপনার অর্ডার আজকেই পাঠানো হবে ইনশাআল্লাহ।", createdAt: new Date(Date.now() - 2*60000).toISOString() },
  { id: 2, userId: "1", platform: "facebook",  fromNumber: "100012345678",   senderName: "মোনা লিসা",        message: "পণ্যের দাম কত?",               reply: "আমাদের পণ্যের দাম ৫০০ থেকে ২০০০ টাকা।",      createdAt: new Date(Date.now() - 5*60000).toISOString() },
  { id: 3, userId: "1", platform: "instagram", fromNumber: "@riya_fashion",   senderName: "রিয়া আক্তার",     message: "নতুন কালেকশন কবে আসবে?",      reply: "এই সপ্তাহেই নতুন কালেকশন আসছে!",             createdAt: new Date(Date.now() - 10*60000).toISOString() },
  { id: 4, userId: "1", platform: "whatsapp",  fromNumber: "+8801987654321", senderName: "করিম মিয়া",       message: "ডেলিভারি কতদিনে হবে?",         reply: "ঢাকায় ১-২ দিন, ঢাকার বাইরে ৩-৫ দিন।",       createdAt: new Date(Date.now() - 20*60000).toISOString() },
  { id: 5, userId: "1", platform: "whatsapp",  fromNumber: "+8801611223344", senderName: "সুমাইয়া বেগম",    message: "রিটার্ন পলিসি কী?",            reply: "৭ দিনের মধ্যে ফেরত দিতে পারবেন।",             createdAt: new Date(Date.now() - 35*60000).toISOString() },
  { id: 6, userId: "1", platform: "facebook",  fromNumber: "100099887766",   senderName: "হাসান আলী",        message: "Cash on delivery আছে?",        reply: "হ্যাঁ, সারা বাংলাদেশে COD সুবিধা আছে।",        createdAt: new Date(Date.now() - 60*60000).toISOString() },
  { id: 7, userId: "1", platform: "instagram", fromNumber: "@karim_shops",   senderName: "করিম শপস",         message: "Wholesale দাম পাওয়া যাবে?",    reply: "অবশ্যই! ০১XXXXXXXXX নম্বরে কল করুন।",          createdAt: new Date(Date.now() - 2*3600000).toISOString() },
  { id: 8, userId: "1", platform: "whatsapp",  fromNumber: "+8801755443322", senderName: "নাজমুল হোসেন",   message: "Stock আছে কিনা জানাবেন।",      reply: "হ্যাঁ, এখন stock আছে। Order দিন।",              createdAt: new Date(Date.now() - 3*3600000).toISOString() },
];

function formatTime(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  const now = Date.now();
  const diff = now - d.getTime();
  if (diff < 60000) return "এইমাত্র";
  if (diff < 3600000) return `${Math.floor(diff / 60000)} মিনিট আগে`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} ঘণ্টা আগে`;
  return d.toLocaleDateString("bn-BD", { day: "numeric", month: "short", year: "numeric" });
}

function formatFullDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("bn-BD", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function MessageLogsPage() {
  const [platform, setPlatform] = useState<Platform>("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [search, setSearch] = useState("");
  const [logs, setLogs] = useState<MessageLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (platform !== "all") params.set("platform", platform);
      if (startDate) params.set("startDate", startDate);
      if (endDate) params.set("endDate", endDate);

      const res = await fetch(`/api/message-logs?${params}`, { credentials: "include" });
      if (res.ok) {
        const data = await res.json() as { logs: MessageLog[] };
        setLogs(data.logs.length > 0 ? data.logs : MOCK_LOGS);
      } else {
        setLogs(MOCK_LOGS);
      }
    } catch {
      setLogs(MOCK_LOGS);
    } finally {
      setLoading(false);
    }
  }, [platform, startDate, endDate]);

  useEffect(() => {
    fetchLogs();
    setPage(1);
  }, [fetchLogs]);

  const filtered = logs.filter(log => {
    if (search.trim() === "") return true;
    const q = search.toLowerCase();
    return (
      (log.senderName ?? "").toLowerCase().includes(q) ||
      (log.fromNumber ?? "").toLowerCase().includes(q) ||
      (log.message ?? "").toLowerCase().includes(q) ||
      (log.reply ?? "").toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    total: logs.length,
    whatsapp: logs.filter(l => l.platform === "whatsapp").length,
    facebook: logs.filter(l => l.platform === "facebook").length,
    instagram: logs.filter(l => l.platform === "instagram").length,
  };

  const cardStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(139,92,246,0.15)",
    borderRadius: 14,
    padding: "18px 22px",
  };

  return (
    <DashboardLayout>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 8px" }}>

        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
              📨
            </div>
            <div>
              <h1 style={{ color: "#e9d5ff", fontSize: 22, fontWeight: 700, margin: 0 }}>মেসেজ লগস</h1>
              <p style={{ color: "#6060a0", fontSize: 13, margin: 0 }}>সকল incoming messages এবং auto-replies</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "মোট মেসেজ", value: stats.total, icon: "📨", color: "#8b5cf6" },
            { label: "WhatsApp", value: stats.whatsapp, icon: "💬", color: "#25d366" },
            { label: "Facebook", value: stats.facebook, icon: "📘", color: "#1877f2" },
            { label: "Instagram", value: stats.instagram, icon: "📸", color: "#e1306c" },
          ].map(s => (
            <div key={s.label} style={{ ...cardStyle, textAlign: "center", padding: "16px 12px" }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#6060a0", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ ...cardStyle, marginBottom: 20, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          {/* Search */}
          <div style={{ position: "relative", flex: "1 1 200px" }}>
            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#6060a0", fontSize: 15 }}>🔍</span>
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="নাম, নম্বর বা মেসেজ খুঁজুন..."
              style={{ width: "100%", paddingLeft: 36, paddingRight: 12, height: 38, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 10, color: "#e9d5ff", fontSize: 13, outline: "none", boxSizing: "border-box" }}
            />
          </div>

          {/* Platform filter */}
          <div style={{ display: "flex", gap: 6 }}>
            {([
              { key: "all", label: "সব", icon: "📨" },
              { key: "whatsapp", label: "WhatsApp", icon: "💬" },
              { key: "facebook", label: "Facebook", icon: "📘" },
              { key: "instagram", label: "Instagram", icon: "📸" },
            ] as const).map(p => (
              <button
                key={p.key}
                onClick={() => { setPlatform(p.key); setPage(1); }}
                style={{
                  padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
                  background: platform === p.key ? "rgba(139,92,246,0.25)" : "rgba(255,255,255,0.04)",
                  border: platform === p.key ? "1px solid rgba(139,92,246,0.6)" : "1px solid rgba(255,255,255,0.08)",
                  color: platform === p.key ? "#c4b5fd" : "#7070a0",
                  transition: "all 0.2s",
                }}
              >
                {p.icon} {p.label}
              </button>
            ))}
          </div>

          {/* Date filters */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input
              type="date"
              value={startDate}
              onChange={e => { setStartDate(e.target.value); setPage(1); }}
              style={{ height: 38, padding: "0 10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 10, color: "#e9d5ff", fontSize: 12, outline: "none" }}
            />
            <span style={{ color: "#6060a0", fontSize: 12 }}>থেকে</span>
            <input
              type="date"
              value={endDate}
              onChange={e => { setEndDate(e.target.value); setPage(1); }}
              style={{ height: 38, padding: "0 10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 10, color: "#e9d5ff", fontSize: 12, outline: "none" }}
            />
            {(startDate || endDate) && (
              <button
                onClick={() => { setStartDate(""); setEndDate(""); setPage(1); }}
                style={{ height: 38, padding: "0 12px", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, color: "#f87171", fontSize: 12, cursor: "pointer" }}
              >
                ✕ ক্লিয়ার
              </button>
            )}
          </div>

          <button
            onClick={fetchLogs}
            style={{ height: 38, padding: "0 16px", background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)", borderRadius: 10, color: "#c4b5fd", fontSize: 13, cursor: "pointer" }}
          >
            🔄 রিফ্রেশ
          </button>
        </div>

        {/* Logs Table */}
        <div style={cardStyle}>
          {loading ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#6060a0" }}>
              <div className="dots-loader" style={{ justifyContent: "center", marginBottom: 12 }}><div className="dot dot-1"/><div className="dot dot-2"/><div className="dot dot-3"/><div className="dot dot-4"/></div>
              <div>লোড হচ্ছে...</div>
            </div>
          ) : paginated.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#6060a0" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
              <div style={{ fontSize: 15, color: "#8080b0" }}>কোনো মেসেজ পাওয়া যায়নি</div>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ fontSize: 13, color: "#6060a0" }}>
                  মোট <span style={{ color: "#c4b5fd", fontWeight: 600 }}>{filtered.length}</span>টি মেসেজ
                </div>
                <div style={{ fontSize: 12, color: "#6060a0" }}>
                  পৃষ্ঠা {page}/{totalPages || 1}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {paginated.map(log => {
                  const meta = PLATFORM_META[log.platform] ?? { label: log.platform, color: "#8b5cf6", icon: "💬", bg: "rgba(139,92,246,0.1)" };
                  const isExpanded = expanded === log.id;

                  return (
                    <div
                      key={log.id}
                      style={{
                        background: isExpanded ? "rgba(139,92,246,0.06)" : "rgba(255,255,255,0.02)",
                        border: isExpanded ? "1px solid rgba(139,92,246,0.35)" : "1px solid rgba(255,255,255,0.06)",
                        borderRadius: 12,
                        overflow: "hidden",
                        transition: "all 0.2s",
                        cursor: "pointer",
                      }}
                      onClick={() => setExpanded(isExpanded ? null : log.id)}
                    >
                      <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                        {/* Platform badge */}
                        <div style={{
                          width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                          background: meta.bg, border: `1px solid ${meta.color}40`,
                          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                        }}>
                          {meta.icon}
                        </div>

                        {/* Sender info */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                            <span style={{ fontSize: 14, fontWeight: 600, color: "#e9d5ff" }}>
                              {log.senderName ?? "অজানা"}
                            </span>
                            <span style={{
                              fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20,
                              background: meta.bg, color: meta.color, border: `1px solid ${meta.color}40`,
                            }}>
                              {meta.label}
                            </span>
                          </div>
                          <div style={{ fontSize: 12, color: "#7070a0" }}>
                            {log.fromNumber ?? "—"}
                          </div>
                        </div>

                        {/* Message preview */}
                        <div style={{ flex: 2, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
                          <div style={{ fontSize: 13, color: "#c4b5fd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            <span style={{ color: "#6060a0", fontSize: 11, marginRight: 6 }}>▶</span>
                            {log.message ?? "—"}
                          </div>
                          {log.reply && (
                            <div style={{ fontSize: 12, color: "#7070a0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              <span style={{ color: "#25d366", fontSize: 11, marginRight: 6 }}>↩</span>
                              {log.reply}
                            </div>
                          )}
                        </div>

                        {/* Time */}
                        <div style={{ flexShrink: 0, textAlign: "right" }}>
                          <div style={{ fontSize: 12, color: "#6060a0" }}>{formatTime(log.createdAt)}</div>
                          <div style={{ fontSize: 10, color: "#3d3d6b", marginTop: 2 }}>{isExpanded ? "▲" : "▼"}</div>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div style={{ borderTop: "1px solid rgba(139,92,246,0.15)", padding: "16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                          <div>
                            <div style={{ fontSize: 11, color: "#6060a0", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                              📩 আসা মেসেজ
                            </div>
                            <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "12px 14px", fontSize: 14, color: "#e9d5ff", lineHeight: 1.6 }}>
                              {log.message ?? "—"}
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize: 11, color: "#25d366", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                              ↩ অটো-রিপ্লাই
                            </div>
                            <div style={{ background: "rgba(37,211,102,0.06)", border: "1px solid rgba(37,211,102,0.15)", borderRadius: 10, padding: "12px 14px", fontSize: 14, color: "#a7f3d0", lineHeight: 1.6 }}>
                              {log.reply ?? <span style={{ color: "#6060a0", fontStyle: "italic" }}>কোনো reply নেই</span>}
                            </div>
                          </div>
                          <div style={{ gridColumn: "1/-1" }}>
                            <div style={{ display: "flex", gap: 24, fontSize: 12, color: "#6060a0" }}>
                              <span>📅 {formatFullDate(log.createdAt)}</span>
                              <span>📱 {meta.label}</span>
                              <span>📞 {log.fromNumber ?? "—"}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 20 }}>
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    style={{ padding: "6px 14px", borderRadius: 8, background: page === 1 ? "rgba(255,255,255,0.03)" : "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.2)", color: page === 1 ? "#3d3d6b" : "#c4b5fd", cursor: page === 1 ? "default" : "pointer", fontSize: 13 }}
                  >
                    ← আগে
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      style={{ width: 34, height: 34, borderRadius: 8, background: page === p ? "rgba(139,92,246,0.3)" : "rgba(255,255,255,0.03)", border: page === p ? "1px solid rgba(139,92,246,0.5)" : "1px solid rgba(255,255,255,0.06)", color: page === p ? "#c4b5fd" : "#6060a0", cursor: "pointer", fontSize: 13, fontWeight: page === p ? 700 : 400 }}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    style={{ padding: "6px 14px", borderRadius: 8, background: page === totalPages ? "rgba(255,255,255,0.03)" : "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.2)", color: page === totalPages ? "#3d3d6b" : "#c4b5fd", cursor: page === totalPages ? "default" : "pointer", fontSize: 13 }}
                  >
                    পরে →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

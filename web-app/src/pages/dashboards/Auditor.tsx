import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const sampleReport = {
  url: "https://example.com",
  seo: 72,
  performance: 58,
  security: 88,
  mobile: 81,
  issues: [
    { type: "error", title: "Missing Meta Description", desc: "7 pages are missing meta descriptions. This hurts SEO click-through rates.", fix: "Add unique meta descriptions to each page." },
    { type: "warning", title: "Large Image Files", desc: "12 images over 500KB are slowing page load. Users may leave before page loads.", fix: "Compress images using WebP format." },
    { type: "warning", title: "No SSL on Subdomains", desc: "2 subdomains are not using HTTPS.", fix: "Install SSL certificates for all subdomains." },
    { type: "info", title: "Missing Open Graph Tags", desc: "Social sharing previews will not display correctly.", fix: "Add og:title, og:image, og:description tags." },
    { type: "error", title: "Broken Links Detected", desc: "3 internal links return 404 errors.", fix: "Fix or remove broken links." },
  ],
  keywords: [
    { term: "online shop bangladesh", pos: 12, vol: "8,400" },
    { term: "buy clothes online bd", pos: 7, vol: "5,200" },
    { term: "free delivery dhaka", pos: 23, vol: "3,100" },
    { term: "fashion bd", pos: 4, vol: "12,500" },
  ]
};

export default function AuditorDash() {
  const [url, setUrl] = useState("");
  const [scanning, setScanning] = useState(false);
  const [report, setReport] = useState<typeof sampleReport | null>(null);
  const [tab, setTab] = useState<"overview" | "seo" | "performance" | "keywords">("overview");

  const scan = () => {
    if (!url.trim()) return;
    setScanning(true);
    setReport(null);
    setTimeout(() => { setScanning(false); setReport({ ...sampleReport, url }); }, 3500);
  };

  const ScoreRing = ({ score, color, label }: { score: number; color: string; label: string }) => {
    const r = 42; const c = 2 * Math.PI * r; const dash = (score / 100) * c;
    return (
      <div style={{ textAlign: "center" }}>
        <svg width={100} height={100} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={50} cy={50} r={r} fill="none" stroke="rgba(139,92,246,0.1)" strokeWidth={8} />
          <circle cx={50} cy={50} r={r} fill="none" stroke={color} strokeWidth={8} strokeDasharray={`${dash} ${c}`} strokeLinecap="round" style={{ transition: "stroke-dasharray 1s ease" }} />
        </svg>
        <div style={{ marginTop: -70, fontSize: 22, fontWeight: 800, color: "white" }}>{score}</div>
        <div style={{ marginTop: 44, fontSize: 12, color: "#6060a0" }}>{label}</div>
      </div>
    );
  };

  const issueIcon = (t: string) => t === "error" ? "🔴" : t === "warning" ? "🟡" : "🔵";
  const issueColor = (t: string) => t === "error" ? "rgba(239,68,68,0.1)" : t === "warning" ? "rgba(245,158,11,0.1)" : "rgba(6,182,212,0.1)";
  const issueBorder = (t: string) => t === "error" ? "rgba(239,68,68,0.3)" : t === "warning" ? "rgba(245,158,11,0.3)" : "rgba(6,182,212,0.3)";

  return (
    <DashboardLayout title="AI Digital Auditor">
      <div style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.12),rgba(79,70,229,0.08))", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 18, padding: 28, marginBottom: 28 }}>
        <div style={{ fontWeight: 800, color: "white", fontSize: 20, marginBottom: 8 }}>🔍 Website Audit Tool</div>
        <p style={{ color: "#6060a0", marginBottom: 20, fontSize: 14 }}>আপনার ওয়েবসাইটের SEO, Performance এবং Security অডিট করুন বিনামূল্যে।</p>
        <div style={{ display: "flex", gap: 12 }}>
          <input className="input-dark" value={url} onChange={e => setUrl(e.target.value)} onKeyDown={e => e.key === "Enter" && scan()} placeholder="https://yourwebsite.com" style={{ flex: 1, fontSize: 15 }} />
          <button className="btn-primary" onClick={scan} disabled={scanning} style={{ padding: "0 28px", fontSize: 14, display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
            {scanning ? (
              <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Scanning...</>
            ) : "🚀 Start Audit"}
          </button>
        </div>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

        {scanning && (
          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13, color: "#6060a0" }}>
              <span>Analyzing website...</span>
              <span>Please wait</span>
            </div>
            <div style={{ height: 6, background: "rgba(139,92,246,0.1)", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", background: "linear-gradient(90deg,#7c3aed,#00d4ff)", borderRadius: 3, animation: "progress 3.5s ease forwards" }} />
            </div>
            <style>{`@keyframes progress{from{width:0%}to{width:95%}}`}</style>
            <div style={{ marginTop: 12, display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["Checking SEO...", "Analyzing performance...", "Security scan...", "Mobile audit..."].map(s => (
                <span key={s} style={{ fontSize: 12, color: "#4040a0", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ display: "inline-block", width: 12, height: 12, border: "2px solid rgba(139,92,246,0.3)", borderTop: "2px solid #a78bfa", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> {s}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {report && (
        <>
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {(["overview", "seo", "performance", "keywords"] as const).map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ background: tab === t ? "rgba(139,92,246,0.15)" : "transparent", border: `1px solid ${tab === t ? "rgba(139,92,246,0.4)" : "rgba(139,92,246,0.1)"}`, color: tab === t ? "#a78bfa" : "#6060a0", padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, textTransform: "capitalize" }}>{t}</button>
            ))}
          </div>

          {tab === "overview" && (
            <div>
              <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 28, marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                  <div>
                    <div style={{ fontWeight: 700, color: "white", fontSize: 16 }}>Audit Report</div>
                    <div style={{ color: "#6060a0", fontSize: 13, marginTop: 4 }}>{report.url}</div>
                  </div>
                  <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", color: "#22c55e", padding: "6px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600 }}>✓ Audit Complete</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
                  <ScoreRing score={report.seo} color="#a78bfa" label="SEO Score" />
                  <ScoreRing score={report.performance} color="#f59e0b" label="Performance" />
                  <ScoreRing score={report.security} color="#22c55e" label="Security" />
                  <ScoreRing score={report.mobile} color="#06b6d4" label="Mobile" />
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ fontWeight: 700, color: "white", marginBottom: 4 }}>Issues Found ({report.issues.length})</div>
                {report.issues.map((issue, i) => (
                  <div key={i} style={{ background: issueColor(issue.type), border: `1px solid ${issueBorder(issue.type)}`, borderRadius: 12, padding: "16px 20px" }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ fontSize: 16 }}>{issueIcon(issue.type)}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, color: "white", marginBottom: 4 }}>{issue.title}</div>
                        <div style={{ color: "#8080b0", fontSize: 13, marginBottom: 8, lineHeight: 1.5 }}>{issue.desc}</div>
                        <div style={{ fontSize: 12, color: "#a78bfa" }}>💡 Fix: {issue.fix}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "seo" && (
            <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 24 }}>
              <div style={{ fontWeight: 700, color: "white", marginBottom: 20 }}>SEO Analysis</div>
              {[
                { label: "Title Tags", score: 90, status: "good" },
                { label: "Meta Descriptions", score: 45, status: "poor" },
                { label: "Heading Structure", score: 78, status: "ok" },
                { label: "Internal Linking", score: 65, status: "ok" },
                { label: "Image Alt Tags", score: 55, status: "poor" },
                { label: "Schema Markup", score: 20, status: "poor" },
              ].map(item => (
                <div key={item.label} style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 14, color: "#a0a0c0" }}>{item.label}</span>
                    <span style={{ fontWeight: 700, color: item.status === "good" ? "#22c55e" : item.status === "ok" ? "#f59e0b" : "#ef4444" }}>{item.score}/100</span>
                  </div>
                  <div style={{ height: 6, background: "rgba(139,92,246,0.08)", borderRadius: 3 }}>
                    <div style={{ height: "100%", width: `${item.score}%`, background: item.status === "good" ? "#22c55e" : item.status === "ok" ? "#f59e0b" : "#ef4444", borderRadius: 3, transition: "width 1s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "performance" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {[{ label: "Page Load Time", value: "4.2s", target: "<3s", bad: true }, { label: "First Contentful Paint", value: "2.1s", target: "<1.8s", bad: true }, { label: "Time to Interactive", value: "5.8s", target: "<5s", bad: true }, { label: "Core Web Vitals", value: "Needs Work", target: "Good", bad: true }].map(m => (
                <div key={m.label} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 22 }}>
                  <div style={{ fontSize: 13, color: "#6060a0", marginBottom: 8 }}>{m.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: m.bad ? "#ef4444" : "#22c55e" }}>{m.value}</div>
                  <div style={{ fontSize: 12, color: "#4040a0", marginTop: 6 }}>Target: {m.target}</div>
                </div>
              ))}
            </div>
          )}

          {tab === "keywords" && (
            <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, overflow: "hidden" }}>
              <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(139,92,246,0.1)", fontWeight: 700, color: "white" }}>Keyword Rankings</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(139,92,246,0.07)" }}>
                    {["Keyword", "Position", "Monthly Volume", "Status"].map(h => (
                      <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontSize: 12, color: "#6060a0", fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {report.keywords.map((k, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid rgba(139,92,246,0.05)" }}>
                      <td style={{ padding: "14px 24px", color: "#c0c0e0", fontSize: 14 }}>{k.term}</td>
                      <td style={{ padding: "14px 24px" }}>
                        <span style={{ color: k.pos <= 10 ? "#22c55e" : "#f59e0b", fontWeight: 700, fontSize: 16 }}>#{k.pos}</span>
                      </td>
                      <td style={{ padding: "14px 24px", color: "white", fontWeight: 600 }}>{k.vol}</td>
                      <td style={{ padding: "14px 24px" }}>
                        <span style={{ background: k.pos <= 10 ? "rgba(34,197,94,0.1)" : "rgba(245,158,11,0.1)", color: k.pos <= 10 ? "#22c55e" : "#f59e0b", padding: "3px 10px", borderRadius: 6, fontSize: 12 }}>
                          {k.pos <= 10 ? "Top 10 ✓" : "Improve"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!report && !scanning && (
        <div style={{ textAlign: "center", padding: "60px 40px", color: "#3030a0" }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>🔍</div>
          <div style={{ fontSize: 18, color: "#5050a0", fontWeight: 700 }}>Enter a website URL above to start auditing</div>
          <div style={{ fontSize: 14, color: "#3030a0", marginTop: 8 }}>SEO, Performance, Security এবং Mobile readiness চেক করুন বিনামূল্যে</div>
        </div>
      )}
    </DashboardLayout>
  );
}

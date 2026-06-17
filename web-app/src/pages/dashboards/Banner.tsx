import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";

const templates = [
  { id: 1, name: "Eid Sale",        bg: "linear-gradient(135deg,#7c3aed,#4f46e5)", icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png" },
  { id: 2, name: "Flash Deal",      bg: "linear-gradient(135deg,#ef4444,#dc2626)", icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png" },
  { id: 3, name: "Product Launch",  bg: "linear-gradient(135deg,#06b6d4,#0e7490)", icon: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png" },
  { id: 4, name: "Festival Offer",  bg: "linear-gradient(135deg,#f59e0b,#d97706)", icon: "https://cdn-icons-png.flaticon.com/512/2460/2460471.png" },
  { id: 5, name: "Brand Story",     bg: "linear-gradient(135deg,#10b981,#059669)", icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png" },
  { id: 6, name: "Social Proof",    bg: "linear-gradient(135deg,#8b5cf6,#7c3aed)", icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png" },
];

export default function BannerDash() {
  const [text, setText] = useState("ঈদ স্পেশাল অফার! সব পণ্যে ৩০% ছাড়");
  const [subtext, setSubtext] = useState(
    "আজই অর্ডার করুন এবং ফ্রি ডেলিভারি পান",
  );
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [colorTheme, setColorTheme] = useState("#7c3aed");

  const generate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  const selected = templates.find((t) => t.id === selectedTemplate)!;

  return (
    <DashboardLayout title="AI Banner Designer">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              background: "rgba(15,15,26,0.9)",
              border: "1px solid rgba(139,92,246,0.15)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div style={{ fontWeight: 700, color: "white", marginBottom: 18 }}>
              Banner Content
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <div
                  style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}
                >
                  Main Text (হেডিং)
                </div>
                <input
                  className="input-dark"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Banner headline..."
                />
              </div>
              <div>
                <div
                  style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}
                >
                  Subtext
                </div>
                <input
                  className="input-dark"
                  value={subtext}
                  onChange={(e) => setSubtext(e.target.value)}
                  placeholder="Sub-headline..."
                />
              </div>
              <div>
                <div
                  style={{ fontSize: 12, color: "#6060a0", marginBottom: 8 }}
                >
                  Color Theme
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  {[
                    "#7c3aed",
                    "#ef4444",
                    "#f59e0b",
                    "#06b6d4",
                    "#10b981",
                    "#E1306C",
                  ].map((c) => (
                    <div
                      key={c}
                      onClick={() => setColorTheme(c)}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: c,
                        cursor: "pointer",
                        border:
                          colorTheme === c
                            ? "3px solid white"
                            : "3px solid transparent",
                        transition: "border 0.2s",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: "rgba(15,15,26,0.9)",
              border: "1px solid rgba(139,92,246,0.15)",
              borderRadius: 14,
              padding: 24,
            }}
          >
            <div style={{ fontWeight: 700, color: "white", marginBottom: 16 }}>
              Select Template
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 10,
              }}
            >
              {templates.map((t) => (
                <div
                  key={t.id}
                  onClick={() => setSelectedTemplate(t.id)}
                  style={{
                    background: t.bg,
                    borderRadius: 10,
                    padding: "16px 10px",
                    textAlign: "center",
                    cursor: "pointer",
                    border:
                      selectedTemplate === t.id
                        ? "2px solid white"
                        : "2px solid transparent",
                    transition: "all 0.2s",
                  }}
                >
                  <img src={t.icon} alt={t.name} style={{ width: 22, height: 22, objectFit: "contain", marginBottom: 6, filter: "drop-shadow(0 0 4px rgba(255,255,255,0.8))" }} />
                  <div
                    style={{ fontSize: 11, color: "white", fontWeight: 600 }}
                  >
                    {t.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="btn-primary"
            onClick={generate}
            disabled={generating}
            style={{
              padding: "14px",
              fontSize: 15,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {generating ? (
              <>
                <span
                  style={{
                    display: "inline-block",
                    width: 18,
                    height: 18,
                    border: "2px solid rgba(255,255,255,0.3)",
                    borderTop: "2px solid white",
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                Generating with AI...
              </>
            ) : (
              "🎨 Generate Banner with AI"
            )}
          </button>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>

        <div>
          <div style={{ fontWeight: 700, color: "white", marginBottom: 16 }}>
            Preview
          </div>
          <div
            style={{
              width: "100%",
              aspectRatio: "16/9",
              background: selected.bg,
              borderRadius: 16,
              overflow: "hidden",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px 32px",
              textAlign: "center",
              boxShadow: "0 0 40px rgba(139,92,246,0.3)",
              border: "2px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -40,
                right: -40,
                width: 160,
                height: 160,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.08)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -30,
                left: -30,
                width: 120,
                height: 120,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.06)",
              }}
            />

            <div
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.7)",
                letterSpacing: "0.15em",
                fontWeight: 600,
                marginBottom: 16,
                background: "rgba(255,255,255,0.1)",
                padding: "4px 14px",
                borderRadius: 100,
              }}
            >
              SPECIAL OFFER
            </div>
            <h2
              style={{
                color: "white",
                fontSize: "clamp(18px,3vw,28px)",
                fontWeight: 900,
                margin: "0 0 12px",
                lineHeight: 1.2,
                textShadow: "0 2px 10px rgba(0,0,0,0.3)",
              }}
            >
              {text || "Your Banner Headline"}
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.85)",
                fontSize: 14,
                margin: "0 0 24px",
                lineHeight: 1.5,
              }}
            >
              {subtext || "Sub-headline goes here"}
            </p>
            <div
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "2px solid rgba(255,255,255,0.4)",
                color: "white",
                padding: "10px 28px",
                borderRadius: 8,
                fontWeight: 700,
                fontSize: 14,
                backdropFilter: "blur(8px)",
              }}
            >
              অর্ডার করুন →
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 12,
                right: 16,
                fontSize: 10,
                color: "rgba(255,255,255,0.4)",
                fontWeight: 600,
              }}
            >
              Powered by Velqo AI 2.0
            </div>
          </div>

          {generated && (
            <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
              <button
                className="btn-primary"
                style={{ flex: 1, padding: "12px" }}
              >
                ⬇ Download PNG
              </button>
              <button
                className="btn-outline-neon"
                style={{ flex: 1, padding: "12px" }}
              >
                ⬇ Download JPG
              </button>
            </div>
          )}

          <div
            style={{
              background: "rgba(15,15,26,0.9)",
              border: "1px solid rgba(139,92,246,0.12)",
              borderRadius: 14,
              padding: 20,
              marginTop: 20,
            }}
          >
            <div
              style={{
                fontWeight: 700,
                color: "white",
                marginBottom: 14,
                fontSize: 14,
              }}
            >
              Size Options
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {[
                "Facebook Post (1200×628)",
                "Instagram Square (1080×1080)",
                "Story (1080×1920)",
                "Twitter Banner (1500×500)",
                "LinkedIn (1200×627)",
              ].map((s) => (
                <div
                  key={s}
                  style={{
                    background: "rgba(139,92,246,0.08)",
                    border: "1px solid rgba(139,92,246,0.2)",
                    borderRadius: 8,
                    padding: "6px 14px",
                    fontSize: 12,
                    color: "#a78bfa",
                    cursor: "pointer",
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

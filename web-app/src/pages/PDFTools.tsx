import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { FreeToolWrapper } from "../components/FreeToolLayout";

const tools = [
  { id: "merge",    name: "Merge PDFs",    icon: "https://cdn-icons-png.flaticon.com/512/2489/2489756.png", desc: "Multiple PDF একটায় মেশান", color: "#ef4444" },
  { id: "split",    name: "Split PDF",     icon: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png", desc: "PDF কে আলাদা করুন",        color: "#f59e0b" },
  { id: "compress", name: "Compress PDF",  icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png", desc: "PDF size ছোট করুন",         color: "#22c55e" },
  { id: "word",     name: "PDF to Word",   icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png", desc: "PDF থেকে Word বানান",       color: "#3b82f6" },
  { id: "image",    name: "PDF to Image",  icon: "https://cdn-icons-png.flaticon.com/512/709/709612.png",   desc: "PDF থেকে ছবি বানান",        color: "#a78bfa" },
  { id: "rotate",   name: "Rotate PDF",    icon: "https://cdn-icons-png.flaticon.com/512/2088/2088617.png", desc: "PDF page ঘুরান",             color: "#06b6d4" },
];

export default function PDFTools({ onBack }: { onBack: () => void }) {
  const { user } = useAuth();
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [files, setFiles] = useState<string[]>([]);
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    content: { padding: "24px" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
  };

  const process = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    setProcessing(false);
    setDone(true);
  };

  if (activeTool) {
    const tool = tools.find(t => t.id === activeTool)!;
    const backToList = () => { setActiveTool(null); setDone(false); setFiles([]); };
    return (
      <FreeToolWrapper user={user} title={tool.name} onBack={backToList}>
        <div style={{ ...S.content, maxWidth: "600px" }}>
          <div style={{ marginBottom: "16px" }}>
            <button style={S.backBtn} onClick={backToList}>← সব Tools</button>
          </div>
          <div style={S.card}>
            <div style={{ border: "2px dashed #1e2340", borderRadius: "12px", padding: "48px", textAlign: "center" as "center", cursor: "pointer", marginBottom: "16px" }}
              onClick={() => setFiles([...files, `document_${files.length + 1}.pdf`])}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>📄</div>
              <div style={{ fontWeight: "600", marginBottom: "4px" }}>Click to upload PDF</div>
              <div style={{ color: "#9ca3af", fontSize: "13px" }}>or drag and drop here</div>
            </div>
            {files.length > 0 && (
              <div style={{ marginBottom: "16px" }}>
                {files.map((f, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0a0d1a", borderRadius: "8px", padding: "10px 14px", marginBottom: "8px" }}>
                    <span>📄 {f}</span>
                    <button onClick={() => setFiles(files.filter((_, idx) => idx !== i))} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "16px" }}>✕</button>
                  </div>
                ))}
              </div>
            )}
            {!done ? (
              <button onClick={process} disabled={files.length === 0} style={{ background: files.length > 0 ? `linear-gradient(135deg,${tool.color},#06b6d4)` : "#1a1f35", color: "#fff", border: "none", borderRadius: "8px", padding: "14px", fontWeight: "700", fontSize: "15px", cursor: files.length > 0 ? "pointer" : "not-allowed", width: "100%", opacity: processing ? 0.7 : 1 }}>
                {processing ? "Processing..." : tool.name}
              </button>
            ) : (
              <div style={{ background: "#052e16", border: "1px solid #22c55e44", borderRadius: "12px", padding: "20px", textAlign: "center" as "center" }}>
                <div style={{ color: "#22c55e", fontWeight: "700", fontSize: "16px", marginBottom: "12px" }}>✅ Done!</div>
                <button style={{ background: "linear-gradient(135deg,#22c55e,#06b6d4)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 32px", fontWeight: "700", cursor: "pointer" }}>💾 Download Result</button>
              </div>
            )}
          </div>
        </div>
      </FreeToolWrapper>
    );
  }

  return (
    <FreeToolWrapper user={user} title="PDF Tools" onBack={onBack}>
      <div style={S.content}>
        <h2 style={{ marginBottom: "24px" }}>🛠️ Choose a Tool</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {tools.map(tool => (
            <div key={tool.id} onClick={() => setActiveTool(tool.id)} style={{ ...S.card, cursor: "pointer", textAlign: "center" as "center", transition: "all 0.2s" }}
              onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.border = `1px solid ${tool.color}66`}
              onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.border = "1px solid #1e2340"}>
              <img src={tool.icon} alt={tool.name} style={{ width: 48, height: 48, objectFit: "contain", marginBottom: "12px", filter: `drop-shadow(0 0 10px ${tool.color})` }} />
              <div style={{ fontWeight: "700", fontSize: "16px", marginBottom: "6px" }}>{tool.name}</div>
              <div style={{ color: "#9ca3af", fontSize: "13px" }}>{tool.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </FreeToolWrapper>
  );
}

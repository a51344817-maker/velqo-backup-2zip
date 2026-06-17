import { useState, useRef, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { FreeToolWrapper } from "../components/FreeToolLayout";

export default function QRCodeGenerator({ onBack }: { onBack: () => void }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [qrType, setQrType] = useState("URL");
  const [size, setSize] = useState(200);
  const [generated, setGenerated] = useState(false);
  const [qrUrl, setQrUrl] = useState("");

  const types = ["URL", "WhatsApp", "Email", "Phone", "Text", "WiFi"];

  const getPlaceholder = () => {
    if (qrType === "URL") return "https://velqo.ai";
    if (qrType === "WhatsApp") return "01711234567";
    if (qrType === "Email") return "example@gmail.com";
    if (qrType === "Phone") return "01711234567";
    if (qrType === "WiFi") return "WiFi Name:Password";
    return "Enter your text here...";
  };

  const getQRText = () => {
    if (qrType === "WhatsApp") return `https://wa.me/88${text}`;
    if (qrType === "Email") return `mailto:${text}`;
    if (qrType === "Phone") return `tel:${text}`;
    return text;
  };

  const generateQR = () => {
    if (!text.trim()) return;
    const encoded = encodeURIComponent(getQRText());
    setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}&bgcolor=0a0d1a&color=ffffff`);
    setGenerated(true);
  };

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    content: { padding: "24px", maxWidth: "600px", margin: "0 auto" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
    input: { width: "100%", background: "#0a0d1a", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box" },
    btn: { background: "linear-gradient(135deg,#7c3aed,#06b6d4)", color: "#fff", border: "none", borderRadius: "8px", padding: "14px", fontWeight: "700", fontSize: "15px", cursor: "pointer", width: "100%" },
    label: { color: "#9ca3af", fontSize: "13px", display: "block", marginBottom: "8px" },
  };

  return (
    <FreeToolWrapper user={user} title="QR Code Generator" onBack={onBack}>
      <div style={S.content}>
        <div style={S.card}>
          <label style={S.label}>QR Type</label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" as "wrap", marginBottom: "16px" }}>
            {types.map(t => (
              <button key={t} onClick={() => { setQrType(t); setGenerated(false); }} style={{ background: qrType === t ? "linear-gradient(135deg,#7c3aed,#06b6d4)" : "#1a1f35", color: "#fff", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", fontSize: "13px", cursor: "pointer", fontWeight: qrType === t ? "700" : "400" }}>{t}</button>
            ))}
          </div>
          <label style={S.label}>{qrType === "WhatsApp" ? "Phone Number" : qrType === "WiFi" ? "WiFi Name:Password" : "Enter Content"}</label>
          <input value={text} onChange={e => { setText(e.target.value); setGenerated(false); }} placeholder={getPlaceholder()} style={S.input} />
        </div>

        <div style={S.card}>
          <label style={S.label}>Size: {size}x{size}px</label>
          <input type="range" min="100" max="400" step="50" value={size} onChange={e => { setSize(parseInt(e.target.value)); setGenerated(false); }} style={{ width: "100%", accentColor: "#7c3aed" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#9ca3af", marginTop: "4px" }}>
            <span>Small</span><span>Medium</span><span>Large</span>
          </div>
        </div>

        <button onClick={generateQR} style={S.btn}>🔲 Generate QR Code</button>

        {generated && qrUrl && (
          <div style={{ ...S.card, marginTop: "16px", textAlign: "center" as "center" }}>
            <div style={{ color: "#22c55e", fontWeight: "600", marginBottom: "16px" }}>✅ QR Code Ready!</div>
            <div style={{ background: "#fff", padding: "16px", borderRadius: "12px", display: "inline-block", marginBottom: "16px" }}>
              <img src={qrUrl} alt="QR Code" style={{ display: "block", width: `${size}px`, height: `${size}px` }} />
            </div>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <a href={qrUrl} download="velqo-qr.png" style={{ background: "linear-gradient(135deg,#7c3aed,#06b6d4)", color: "#fff", borderRadius: "8px", padding: "10px 24px", fontWeight: "700", fontSize: "14px", textDecoration: "none" }}>💾 Download</a>
              <button onClick={() => { setText(""); setGenerated(false); }} style={{ background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "10px 20px", cursor: "pointer" }}>🔄 Reset</button>
            </div>
          </div>
        )}
      </div>
    </FreeToolWrapper>
  );
}

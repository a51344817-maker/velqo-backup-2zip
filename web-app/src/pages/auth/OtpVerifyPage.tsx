import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../../contexts/AuthContext";
import logoImg from "../../assets/velqo-logo.png";

export default function OtpVerifyPage() {
  const { verifyOtp, pendingEmail, setPendingEmail, devOtp } = useAuth();
  const [, navigate] = useLocation();
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!pendingEmail) navigate("/register");
  }, [pendingEmail, navigate]);

  const fillDevOtp = () => {
    if (!devOtp) return;
    setDigits(devOtp.split(""));
    refs.current[5]?.focus();
  };

  const updateDigit = (idx: number, val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[idx] = cleaned;
    setDigits(next);
    if (cleaned && idx < 5) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setDigits(pasted.split(""));
      refs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length !== 6) { setError("৬-digit OTP কোড দিন"); return; }
    setError("");
    setLoading(true);
    try {
      await verifyOtp(pendingEmail!, code);
      setSuccess(true);
      setTimeout(() => navigate("/whatsapp"), 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "OTP ভুল হয়েছে");
      setDigits(["", "", "", "", "", ""]);
      refs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const S: Record<string, React.CSSProperties> = {
    page: { minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter',sans-serif", padding: "20px" },
    card: { background: "#0f0f1a", border: "1px solid rgba(139,92,246,0.25)", borderRadius: "20px", padding: "40px", width: "100%", maxWidth: "420px", textAlign: "center" as const },
    digitInput: { width: "52px", height: "60px", background: "rgba(139,92,246,0.08)", border: "2px solid rgba(139,92,246,0.25)", borderRadius: "12px", color: "#fff", fontSize: "26px", fontWeight: "800", textAlign: "center" as const, outline: "none", transition: "all 0.2s" },
    btn: { width: "100%", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", borderRadius: "10px", padding: "13px", color: "#fff", fontSize: "15px", fontWeight: "700", cursor: "pointer", boxShadow: "0 0 24px rgba(124,58,237,0.4)" },
    error: { background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "10px 14px", color: "#fca5a5", fontSize: "13px", marginBottom: "16px" },
    successBox: { background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "8px", padding: "10px 14px", color: "#86efac", fontSize: "13px", marginBottom: "16px" },
    devBox: { background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "12px", padding: "16px", marginBottom: "20px" },
  };

  return (
    <div style={S.page}>
      <style>{`
        .otp-digit:focus { border-color: rgba(139,92,246,0.8) !important; background: rgba(139,92,246,0.15) !important; box-shadow: 0 0 16px rgba(139,92,246,0.3); }
        .otp-digit.filled { border-color: rgba(139,92,246,0.5) !important; }
        .auth-btn:hover { opacity: 0.9; transform: translateY(-1px); }
        .auth-btn { transition: all 0.2s; }
        .dev-fill-btn:hover { background: rgba(245,158,11,0.2) !important; }
      `}</style>
      <div style={S.card}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "24px" }}>
          <img src={logoImg} style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid rgba(139,92,246,0.5)", objectFit: "cover" }} alt="Velqo AI 2.0" />
          <span style={{ fontSize: "22px", fontWeight: "800", color: "#fff" }}>Velqo <span style={{ color: "#a78bfa" }}>AI 2.0</span></span>
        </div>

        <div style={{ fontSize: "48px", marginBottom: "12px" }}>📧</div>
        <h2 style={{ fontSize: "22px", fontWeight: "800", color: "#fff", margin: "0 0 8px" }}>Email যাচাই করুন</h2>
        <p style={{ color: "#6060a0", fontSize: "14px", lineHeight: 1.6, margin: "0 0 8px" }}>
          একটি ৬-digit OTP কোড তৈরি হয়েছে
        </p>
        {pendingEmail && (
          <p style={{ color: "#a78bfa", fontWeight: "600", fontSize: "14px", margin: "0 0 20px" }}>{pendingEmail}</p>
        )}

        {/* Dev mode OTP banner */}
        {devOtp && (
          <div style={S.devBox}>
            <p style={{ color: "#f59e0b", fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", margin: "0 0 8px" }}>🔧 DEV MODE — আপনার OTP</p>
            <div style={{ fontSize: "32px", fontWeight: "900", letterSpacing: "8px", color: "#fff", margin: "0 0 10px" }}>{devOtp}</div>
            <button
              className="dev-fill-btn"
              onClick={fillDevOtp}
              style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.4)", borderRadius: "8px", padding: "6px 16px", color: "#f59e0b", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}
            >
              ✨ Auto-fill করুন
            </button>
          </div>
        )}

        {error && <div style={S.error}>❌ {error}</div>}
        {success && <div style={S.successBox}>✅ যাচাই সফল! Dashboard এ যাচ্ছেন...</div>}

        <form onSubmit={handleSubmit}>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "28px" }} onPaste={handlePaste}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={el => { refs.current[i] = el; }}
                className={`otp-digit${d ? " filled" : ""}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={e => updateDigit(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                style={S.digitInput}
              />
            ))}
          </div>
          <button type="submit" className="auth-btn" style={{ ...S.btn, opacity: (loading || success) ? 0.7 : 1, cursor: (loading || success) ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }} disabled={loading || success}>
            {loading ? <><div className="dots-loader"><div className="dot dot-1"/><div className="dot dot-2"/><div className="dot dot-3"/><div className="dot dot-4"/></div></> : "✅ OTP যাচাই করুন"}
          </button>
        </form>

        <p style={{ color: "#4a4a7a", fontSize: "13px", marginTop: "20px" }}>
          OTP পাননি?{" "}
          <button
            style={{ color: "#a78bfa", background: "none", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", padding: 0 }}
            onClick={() => { setPendingEmail(null); navigate("/register"); }}
          >
            আবার চেষ্টা করুন
          </button>
        </p>
      </div>
    </div>
  );
}

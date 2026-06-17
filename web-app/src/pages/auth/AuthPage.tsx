import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../../contexts/AuthContext";

type Mode = "login" | "register" | "forgot";

const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slideRight {
  from { opacity: 0; transform: translateX(-24px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes slideLeft {
  from { opacity: 0; transform: translateX(24px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes float {
  0%,100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}
@keyframes orb1 {
  0%,100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(30px,-20px) scale(1.1); }
  66% { transform: translate(-20px,15px) scale(0.95); }
}
@keyframes orb2 {
  0%,100% { transform: translate(0,0) scale(1); }
  33% { transform: translate(-25px,20px) scale(1.05); }
  66% { transform: translate(20px,-15px) scale(0.9); }
}
@keyframes shimmer {
  from { left: -100%; }
  to { left: 200%; }
}
@keyframes dotBounce {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
@keyframes featureIn {
  from { opacity: 0; transform: translateX(-16px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes glowDot {
  0%,100% { box-shadow: 0 0 6px #22c55e; }
  50% { box-shadow: 0 0 14px #22c55e; }
}
@keyframes haloPulse {
  0%,100% { box-shadow: 0 0 0 3px rgba(124,58,237,0.12), 0 0 16px rgba(124,58,237,0.15); }
  50% { box-shadow: 0 0 0 4px rgba(124,58,237,0.18), 0 0 24px rgba(124,58,237,0.25); }
}

.auth-root * { box-sizing: border-box; }
.auth-root {
  min-height: 100vh;
  background: #04091a;
  display: flex;
  font-family: 'Inter', system-ui, sans-serif;
  color: #fff;
  position: relative;
  overflow: hidden;
}

.auth-card-3d {
  transition: transform 0.15s ease-out;
  transform-style: preserve-3d;
}

.auth-inp {
  width: 100%;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  padding: 14px 16px;
  color: #fff;
  font-size: 14px;
  outline: none;
  font-family: inherit;
  transition: border-color 0.25s, background 0.25s;
}
.auth-inp:focus {
  border-color: rgba(167,139,250,0.6);
  background: rgba(167,139,250,0.05);
  animation: haloPulse 1.8s ease-in-out infinite;
}
.auth-inp::placeholder { color: #334155; }

.auth-btn {
  width: 100%;
  background: linear-gradient(135deg,#7c3aed,#4f46e5);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 15px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  box-shadow: 0 4px 24px rgba(124,58,237,0.4);
  transition: transform 0.2s, box-shadow 0.2s;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}
.auth-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(124,58,237,0.5);
}
.auth-btn:active:not(:disabled) { transform: translateY(0); }
.auth-btn::after {
  content: '';
  position: absolute;
  top: 0; left: -100%; width: 60%; height: 100%;
  background: linear-gradient(90deg,transparent,rgba(255,255,255,0.1),transparent);
  animation: shimmer 2.5s linear infinite;
}

.social-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  padding: 12px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  color: #e2e8f0;
  font-family: inherit;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
}
.social-btn:hover {
  background: rgba(255,255,255,0.08);
  border-color: rgba(255,255,255,0.2);
  transform: translateY(-1px);
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 10px;
  padding: 12px 14px;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
}
.feature-item:hover {
  background: rgba(255,255,255,0.06);
  border-color: rgba(255,255,255,0.12);
  transform: translateX(4px);
}

.link-btn {
  background: none;
  border: none;
  color: #a78bfa;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  transition: color 0.2s;
  padding: 0;
}
.link-btn:hover { color: #c4b5fd; }

.eye-btn {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  opacity: 0.6;
  transition: opacity 0.2s;
}
.eye-btn:hover { opacity: 1; }
`;

function injectStyle() {
  if (document.getElementById("velqo-auth-css")) return;
  const el = document.createElement("style");
  el.id = "velqo-auth-css";
  el.textContent = STYLE;
  document.head.appendChild(el);
}

// ── ICON HELPERS ──
const ICONS = {
  eyeOpen: "https://cdn-icons-png.flaticon.com/512/159/159604.png",
  eyeClosed: "https://cdn-icons-png.flaticon.com/512/159/159605.png",
  wave: "https://cdn-icons-png.flaticon.com/512/2933/2933245.png",
  rocket: "https://cdn-icons-png.flaticon.com/512/3163/3163478.png",
  lock: "https://cdn-icons-png.flaticon.com/512/1925/1925532.png",
  check: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
};

const Ico = ({ src, size = 16, invert = true }: { src: string; size?: number; invert?: boolean }) => (
  <img src={src} alt="" style={{ width: size, height: size, objectFit: "contain", filter: invert ? "brightness(0) invert(0.6)" : "none", flexShrink: 0 }} />
);

function LoadingDots() {
  return (
    <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
      {[0,1,2].map(i => (
        <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff", display: "inline-block", animation: `dotBounce 0.8s ease ${i*0.15}s infinite` }} />
      ))}
    </span>
  );
}

function PasswordStrength({ password }: { password: string }) {
  const len = password.length;
  const strength = len === 0 ? 0 : len < 4 ? 1 : len < 8 ? 2 : len < 12 ? 3 : 4;
  const colors = ["", "#ef4444", "#f59e0b", "#3b82f6", "#22c55e"];
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  if (!password) return null;
  return (
    <div style={{ marginTop: 8, animation: "fadeUp 0.3s ease" }}>
      <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength ? colors[strength] : "rgba(255,255,255,0.08)", transition: "background 0.3s", boxShadow: i <= strength ? `0 0 6px ${colors[strength]}66` : "none" }} />
        ))}
      </div>
      <span style={{ fontSize: 11, color: colors[strength], fontWeight: 600 }}>{labels[strength]}</span>
    </div>
  );
}

export default function AuthPage({ onSuccess }: { onSuccess?: () => void }) {
  const auth = useAuth();
  const [, navigate] = useLocation();
  const [mode, setMode] = useState<Mode>("login");
  const [prev, setPrev] = useState<Mode>("login");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "", agree: false });
  const [animKey, setAnimKey] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => { injectStyle(); }, []);

  const switchMode = (m: Mode) => { setPrev(mode); setMode(m); setAnimKey(k => k+1); setError(null); };
  const update = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }));

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      if (mode === "login") {
        console.log("Login attempt:", form.email);
        await auth.login(form.email, form.password);
        onSuccess?.();
        navigate("/whatsapp");
      } else if (mode === "register") {
        if (form.password !== form.confirm) {
          setError("পাসওয়ার্ড মিলছে না");
          setLoading(false);
          return;
        }
        await auth.register(form.name, form.email, form.password);
        auth.setPendingEmail(form.email);
        navigate("/verify-otp");
      } else if (mode === "forgot") {
        const result = await auth.forgotPassword(form.email);
        if (result.devOtp) console.log("[DEV] Forgot OTP:", result.devOtp);
        setSent(true);
      }
    } catch (err: unknown) {
      const e = err as Error & { needsVerification?: boolean };
      if (e.needsVerification) {
        navigate("/verify-otp");
        return;
      }
      const msg = e.message || "কিছু একটা সমস্যা হয়েছে";
      setError(msg);
      console.error("Auth error:", e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -5, y: x * 5 });
  };
  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const features = [
    { icon: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg", color: "#25d366", text: "WhatsApp Automation" },
    { icon: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg", color: "#1877f2", text: "Facebook Auto Reply" },
    { icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png", color: "#e1306c", text: "Instagram DM Bot" },
    { icon: "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg", color: "#2aabee", text: "Telegram Broadcast" },
    { icon: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png", color: "#a78bfa", text: "AI Analytics Dashboard" },
  ];

  const goDir = prev === "login" && mode === "register" ? "slideLeft" : "slideRight";

  return (
    <div className="auth-root">
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.09),transparent 70%)", top: -150, left: -150, animation: "orb1 16s ease-in-out infinite", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(6,182,212,0.07),transparent 70%)", bottom: -100, right: "35%", animation: "orb2 20s ease-in-out infinite", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle,rgba(236,72,153,0.04),transparent 70%)", top: "30%", right: "10%", animation: "orb1 12s ease-in-out 4s infinite", pointerEvents: "none" }} />

      {/* ── LEFT PANEL ── */}
      <div style={{ width: "44%", background: "linear-gradient(160deg,#0d0a2e,#0a1628,#04091a)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "48px 40px", position: "relative", borderRight: "1px solid rgba(124,58,237,0.15)" }}>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48, animation: "slideRight 0.6s ease" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#7c3aed,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 24px rgba(124,58,237,0.4)", animation: "float 4s ease-in-out infinite" }}>
            <img src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png" style={{ width: 28, filter: "brightness(0) invert(1)" }} alt="V" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: "-0.5px" }}>
              Velqo <span style={{ background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI</span>
            </div>
            <div style={{ fontSize: 11, color: "#475569", fontWeight: 500 }}>2.0 — Automation Platform</div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginBottom: 36, animation: "fadeUp 0.7s ease 0.1s both" }}>
          <h2 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.2, margin: "0 0 12px", letterSpacing: "-0.5px" }}>
            Automate Your<br />
            <span style={{ background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Business Growth
            </span>
          </h2>
          <p style={{ color: "#475569", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
            Bangladesh's #1 AI automation platform<br />trusted by 50,000+ businesses
          </p>
        </div>

        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8, marginBottom: 36 }}>
          {features.map((f, i) => (
            <div key={i} className="feature-item" style={{ animation: `featureIn 0.5s ease ${0.2 + i*0.08}s both` }}>
              <img src={f.icon} style={{ width: 22, height: 22, objectFit: "contain", filter: `drop-shadow(0 0 6px ${f.color})` }} alt={f.text} />
              <span style={{ fontSize: 13, color: "#cbd5e1", fontWeight: 500, flex: 1 }}>{f.text}</span>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", animation: "glowDot 2s ease-in-out infinite" }} />
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 28, animation: "fadeUp 0.8s ease 0.6s both" }}>
          {[["50K+", "Users"], ["99%", "Uptime"], ["24/7", "Support"], ["17+", "Features"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 800, background: "linear-gradient(135deg,#a78bfa,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{v}</div>
              <div style={{ fontSize: 10, color: "#334155", fontWeight: 600, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 48px" }}>
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="auth-card-3d"
          style={{ width: "100%", maxWidth: 440, perspective: 1000, transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          <div key={animKey} style={{ animation: `${goDir === "slideLeft" ? "slideLeft" : "slideRight"} 0.4s ease` }}>

            {/* ── LOGIN ── */}
            {mode === "login" && (
              <>
                <div style={{ marginBottom: 28, display: "flex", alignItems: "center", gap: 10 }}>
                  <div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.5px", display: "flex", alignItems: "center", gap: 10 }}>
                      Welcome back <Ico src={ICONS.wave} size={26} invert={false} />
                    </h1>
                    <p style={{ color: "#475569", fontSize: 14, margin: 0 }}>Sign in to your Velqo AI account</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                  <button className="social-btn" onClick={() => alert("Facebook login — Coming soon!")} title="Coming soon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" style={{ width: 18, opacity: 0.5 }} alt="fb" />
                    <span style={{ opacity: 0.5 }}>Facebook</span>
                  </button>
                  <button className="social-btn" onClick={() => alert("Google login — Coming soon!")} title="Coming soon">
                    <img src="https://cdn-icons-png.flaticon.com/512/2875/2875331.png" style={{ width: 18, opacity: 0.5 }} alt="google" />
                    <span style={{ opacity: 0.5 }}>Google</span>
                  </button>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
                  <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
                  <span style={{ fontSize: 12, color: "#334155" }}>or continue with email</span>
                  <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
                </div>

                <div style={{ marginBottom: 14, animation: "fadeUp 0.4s ease 0.05s both" }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Email address</label>
                  <input className="auth-inp" value={form.email} onChange={e => update("email", e.target.value)} type="email" placeholder="you@example.com" />
                </div>

                <div style={{ marginBottom: 8, animation: "fadeUp 0.4s ease 0.1s both" }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Password</label>
                  <div style={{ position: "relative" }}>
                    <input className="auth-inp" value={form.password} onChange={e => update("password", e.target.value)} type={showPass ? "text" : "password"} placeholder="••••••••" style={{ paddingRight: 44 }} />
                    <button className="eye-btn" onClick={() => setShowPass(!showPass)}>
                      <Ico src={showPass ? ICONS.eyeOpen : ICONS.eyeClosed} size={18} />
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: "right", marginBottom: 22 }}>
                  <button className="link-btn" onClick={() => switchMode("forgot")}>Forgot password?</button>
                </div>

                {error && (
                  <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#fca5a5", animation: "fadeUp 0.3s ease" }}>
                    {error}
                  </div>
                )}

                <button className="auth-btn" onClick={submit} disabled={loading} style={{ opacity: loading ? 0.85 : 1 }}>
                  {loading ? <LoadingDots /> : <>Sign In <Ico src={ICONS.check} size={16} invert={false} /></>}
                </button>

                <p style={{ textAlign: "center", fontSize: 13, color: "#475569", marginTop: 20 }}>
                  Don't have an account?{" "}
                  <button className="link-btn" onClick={() => switchMode("register")}>Create account</button>
                </p>
              </>
            )}

            {/* ── REGISTER ── */}
            {mode === "register" && (
              <>
                <div style={{ marginBottom: 24 }}>
                  <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.5px", display: "flex", alignItems: "center", gap: 10 }}>
                    Create account <Ico src={ICONS.rocket} size={26} invert={false} />
                  </h1>
                  <p style={{ color: "#475569", fontSize: 14, margin: 0 }}>Start automating your business for free</p>
                </div>

                <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
                  <button className="social-btn" onClick={() => alert("Facebook login — Coming soon!")} title="Coming soon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" style={{ width: 18, opacity: 0.5 }} alt="fb" />
                    <span style={{ opacity: 0.5 }}>Facebook</span>
                  </button>
                  <button className="social-btn" onClick={() => alert("Google login — Coming soon!")} title="Coming soon">
                    <img src="https://cdn-icons-png.flaticon.com/512/2875/2875331.png" style={{ width: 18, opacity: 0.5 }} alt="google" />
                    <span style={{ opacity: 0.5 }}>Google</span>
                  </button>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0" }}>
                  <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
                  <span style={{ fontSize: 12, color: "#334155" }}>or register with email</span>
                  <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.07)" }} />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12, animation: "fadeUp 0.4s ease 0.05s both" }}>
                  <div>
                    <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Full name</label>
                    <input className="auth-inp" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Your name" />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Phone</label>
                    <input className="auth-inp" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="01XXXXXXXXX" />
                  </div>
                </div>

                <div style={{ marginBottom: 12, animation: "fadeUp 0.4s ease 0.1s both" }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Email address</label>
                  <input className="auth-inp" value={form.email} onChange={e => update("email", e.target.value)} type="email" placeholder="you@example.com" />
                </div>

                <div style={{ marginBottom: 12, animation: "fadeUp 0.4s ease 0.15s both" }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Password</label>
                  <div style={{ position: "relative" }}>
                    <input className="auth-inp" value={form.password} onChange={e => update("password", e.target.value)} type={showPass ? "text" : "password"} placeholder="Min. 8 characters" style={{ paddingRight: 44 }} />
                    <button className="eye-btn" onClick={() => setShowPass(!showPass)}>
                      <Ico src={showPass ? ICONS.eyeOpen : ICONS.eyeClosed} size={18} />
                    </button>
                  </div>
                  <PasswordStrength password={form.password} />
                </div>

                <div style={{ marginBottom: 16, animation: "fadeUp 0.4s ease 0.2s both" }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Confirm password</label>
                  <div style={{ position: "relative" }}>
                    <input className="auth-inp" value={form.confirm} onChange={e => update("confirm", e.target.value)} type={showConfirm ? "text" : "password"} placeholder="Re-enter password" style={{ paddingRight: 44, borderColor: form.confirm && form.confirm !== form.password ? "rgba(239,68,68,0.5)" : undefined }} />
                    <button className="eye-btn" onClick={() => setShowConfirm(!showConfirm)}>
                      <Ico src={showConfirm ? ICONS.eyeOpen : ICONS.eyeClosed} size={18} />
                    </button>
                  </div>
                  {form.confirm && form.confirm !== form.password && (
                    <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4, animation: "fadeUp 0.2s ease" }}>Passwords don't match</p>
                  )}
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 20, animation: "fadeUp 0.4s ease 0.25s both" }}>
                  <input type="checkbox" checked={form.agree} onChange={e => update("agree", e.target.checked)} style={{ marginTop: 2, accentColor: "#7c3aed", cursor: "pointer" }} />
                  <span style={{ fontSize: 12, color: "#475569", lineHeight: 1.6 }}>
                    I agree to the{" "}
                    <span style={{ color: "#a78bfa", cursor: "pointer" }}>Terms of Service</span>{" "}
                    and{" "}
                    <span style={{ color: "#a78bfa", cursor: "pointer" }}>Privacy Policy</span>
                  </span>
                </div>

                {error && (
                  <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#fca5a5", animation: "fadeUp 0.3s ease" }}>
                    {error}
                  </div>
                )}

                <button className="auth-btn" onClick={submit} disabled={loading || !form.agree} style={{ opacity: (loading || !form.agree) ? 0.6 : 1 }}>
                  {loading ? <LoadingDots /> : <>Create Free Account <Ico src={ICONS.check} size={16} invert={false} /></>}
                </button>

                <div style={{ textAlign: "center", marginTop: 12 }}>
                  <span style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 20, padding: "5px 14px", fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <Ico src={ICONS.check} size={13} invert={false} /> No credit card required — 100% Free
                  </span>
                </div>

                <p style={{ textAlign: "center", fontSize: 13, color: "#475569", marginTop: 16 }}>
                  Already have an account?{" "}
                  <button className="link-btn" onClick={() => switchMode("login")}>Sign in</button>
                </p>
              </>
            )}

            {/* ── FORGOT PASSWORD ── */}
            {mode === "forgot" && !sent && (
              <>
                <button className="link-btn" onClick={() => switchMode("login")} style={{ color: "#475569", marginBottom: 20, display: "flex", alignItems: "center", gap: 6, fontWeight: 500 }}>
                  ← Back to sign in
                </button>
                <div style={{ marginBottom: 28 }}>
                  <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.5px", display: "flex", alignItems: "center", gap: 10 }}>
                    Reset password <Ico src={ICONS.lock} size={26} invert={false} />
                  </h1>
                  <p style={{ color: "#475569", fontSize: 14, margin: 0, lineHeight: 1.6 }}>Enter your email and we'll send a reset link.</p>
                </div>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, color: "#94a3b8", marginBottom: 6, display: "block", fontWeight: 500 }}>Email address</label>
                  <input className="auth-inp" value={form.email} onChange={e => update("email", e.target.value)} type="email" placeholder="you@example.com" />
                </div>
                <button className="auth-btn" onClick={submit} disabled={loading} style={{ opacity: loading ? 0.8 : 1 }}>
                  {loading ? <LoadingDots /> : "Send Reset Link →"}
                </button>
              </>
            )}

            {/* ── SENT ── */}
            {mode === "forgot" && sent && (
              <div style={{ textAlign: "center", padding: "20px 0", animation: "fadeUp 0.5s ease" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", animation: "float 3s ease-in-out infinite" }}>
                  <Ico src={ICONS.check} size={32} invert={false} />
                </div>
                <h2 style={{ fontWeight: 800, fontSize: 24, margin: "0 0 10px" }}>Check your email</h2>
                <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.7, margin: "0 0 28px" }}>
                  We sent a reset link to<br />
                  <strong style={{ color: "#a78bfa" }}>{form.email}</strong>
                </p>
                <button className="auth-btn" onClick={() => { setSent(false); switchMode("login"); }}>
                  Back to Sign In
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

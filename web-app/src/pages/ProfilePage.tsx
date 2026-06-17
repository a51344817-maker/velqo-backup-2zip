import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "../contexts/AuthContext";
import { ROBOT_AVATARS, saveAvatarIndex } from "../constants/avatars";
import DashboardLayout from "../components/DashboardLayout";
import { useToast } from "../contexts/ToastContext";

const S: Record<string, React.CSSProperties> = {
  card: {
    background: "linear-gradient(145deg,#0e0e22,#12122c)",
    border: "1px solid rgba(139,92,246,0.18)",
    borderRadius: 16, padding: "28px 28px", marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16, fontWeight: 800, color: "#fff", margin: "0 0 4px",
  },
  sectionSub: {
    fontSize: 12, color: "#5a5a8a", margin: "0 0 22px",
  },
  label: {
    display: "block" as const, fontSize: 11, fontWeight: 700,
    color: "rgba(255,255,255,0.38)", letterSpacing: 1.5,
    textTransform: "uppercase" as const, marginBottom: 6,
  },
  input: {
    width: "100%", background: "rgba(139,92,246,0.07)",
    border: "1px solid rgba(139,92,246,0.2)",
    borderRadius: 10, padding: "11px 14px",
    color: "#fff", fontSize: 14, boxSizing: "border-box" as const,
    outline: "none", transition: "all 0.2s",
  },
  inputReadOnly: {
    width: "100%", background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 10, padding: "11px 14px",
    color: "#6060a0", fontSize: 14, boxSizing: "border-box" as const,
  },
  saveBtn: {
    background: "linear-gradient(135deg,#7c3aed,#8b5cf6)",
    border: "none", borderRadius: 10, padding: "11px 28px",
    color: "#fff", fontSize: 14, fontWeight: 700,
    cursor: "pointer", transition: "all 0.2s",
    boxShadow: "0 4px 16px rgba(139,92,246,0.35)",
  },
  dangerBtn: {
    background: "rgba(239,68,68,0.08)",
    border: "1px solid rgba(239,68,68,0.3)",
    borderRadius: 10, padding: "11px 28px",
    color: "#ef4444", fontSize: 14, fontWeight: 700,
    cursor: "pointer", transition: "all 0.2s",
  },
  divider: {
    border: "none", borderTop: "1px solid rgba(139,92,246,0.1)", margin: "20px 0",
  },
};

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <span style={{ color: "#6060a0", fontSize: 13 }}>{label}</span>
      <span style={{ color: "#c4b5fd", fontSize: 13, fontWeight: 600 }}>{value}</span>
    </div>
  );
}

export default function ProfilePage() {
  const { user, updateProfile, changePassword, deleteAccount, logout } = useAuth();
  const [, navigate] = useLocation();

  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatarIndex ?? 0);
  const toast = useToast();
  const [profileLoading, setProfileLoading] = useState(false);

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);

  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setPhone(user.phone ?? "");
      setSelectedAvatar(user.avatarIndex);
    }
  }, [user]);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { toast.error("নাম দিন"); return; }
    setProfileLoading(true);
    try {
      await updateProfile({ name, phone, avatarIndex: selectedAvatar });
      saveAvatarIndex(selectedAvatar);
      toast.success("Profile সফলভাবে আপডেট হয়েছে ✓");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "আপডেট ব্যর্থ হয়েছে");
    } finally { setProfileLoading(false); }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPw !== confirmPw) { toast.error("নতুন password মিলছে না"); return; }
    if (newPw.length < 8) { toast.error("Password কমপক্ষে ৮ অক্ষরের হতে হবে"); return; }
    setPwLoading(true);
    try {
      await changePassword(currentPw, newPw);
      toast.success("Password সফলভাবে পরিবর্তন হয়েছে ✓");
      setCurrentPw(""); setNewPw(""); setConfirmPw("");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Password পরিবর্তন ব্যর্থ");
    } finally { setPwLoading(false); }
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword) { toast.error("Password দিন"); return; }
    setDeleteLoading(true);
    try {
      await deleteAccount(deletePassword);
      navigate("/");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Account মুছতে ব্যর্থ");
    } finally { setDeleteLoading(false); }
  };

  const strength = (() => {
    let s = 0;
    if (newPw.length >= 8) s += 25;
    if (/[A-Z]/.test(newPw)) s += 25;
    if (/[0-9]/.test(newPw)) s += 25;
    if (/[^A-Za-z0-9]/.test(newPw)) s += 25;
    return s;
  })();
  const strengthColor = strength <= 25 ? "#ef4444" : strength <= 50 ? "#f59e0b" : strength <= 75 ? "#22c55e" : "#06b6d4";

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("bn-BD", { year: "numeric", month: "long", day: "numeric" })
    : "অজানা";

  const inputFocusStyle = `
    .prof-input:focus { border-color: rgba(139,92,246,0.55) !important; background: rgba(139,92,246,0.1) !important; box-shadow: 0 0 0 3px rgba(139,92,246,0.1); }
    .prof-input::placeholder { color: rgba(255,255,255,0.2); }
    .prof-save-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(139,92,246,0.45) !important; }
    .prof-danger-btn:hover { background: rgba(239,68,68,0.15) !important; border-color: rgba(239,68,68,0.5) !important; }
    .avatar-pick:hover { transform: scale(1.08) !important; }
  `;

  return (
    <DashboardLayout title="My Profile">
      <style>{inputFocusStyle}</style>
      <div style={{ maxWidth: 720 }}>

        {/* ── SECTION 1: PROFILE INFO ── */}
        <div style={S.card}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
            <div>
              <p style={S.sectionTitle}>Profile তথ্য</p>
              <p style={{ ...S.sectionSub, margin: 0 }}>আপনার নাম, ফোন এবং avatar পরিবর্তন করুন</p>
            </div>
          </div>

          {/* Avatar display + picker */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24, padding: "16px 20px", background: "rgba(139,92,246,0.05)", borderRadius: 12, border: "1px solid rgba(139,92,246,0.12)" }}>
            <div style={{
              width: 72, height: 72, borderRadius: "50%", flexShrink: 0,
              border: `3px solid ${ROBOT_AVATARS[selectedAvatar].color}`,
              boxShadow: `0 0 20px ${ROBOT_AVATARS[selectedAvatar].color}66`,
              overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
            }} dangerouslySetInnerHTML={{ __html: ROBOT_AVATARS[selectedAvatar].svg }} />
            <div style={{ flex: 1 }}>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 12, margin: "0 0 10px" }}>Avatar পরিবর্তন করুন:</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {ROBOT_AVATARS.map((av, i) => (
                  <button
                    key={i} type="button" className="avatar-pick"
                    onClick={() => setSelectedAvatar(i)}
                    style={{
                      width: 44, height: 44, borderRadius: "50%", border: `2px solid ${selectedAvatar === i ? av.color : "rgba(255,255,255,0.1)"}`,
                      boxShadow: selectedAvatar === i ? `0 0 12px ${av.color}88` : "none",
                      background: "none", cursor: "pointer", overflow: "hidden", padding: 0,
                      transform: selectedAvatar === i ? "scale(1.15)" : "scale(1)",
                      transition: "all 0.2s",
                    }}
                    dangerouslySetInnerHTML={{ __html: av.svg }}
                  />
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleProfileSave}>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              <div>
                <label style={S.label}>পূর্ণ নাম</label>
                <input className="prof-input" style={S.input} type="text" value={name} onChange={e => setName(e.target.value)} placeholder="আপনার নাম" required />
              </div>
              <div>
                <label style={S.label}>ফোন নম্বর</label>
                <input className="prof-input" style={S.input} type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+880 1XXX-XXXXXX" />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={S.label}>EMAIL (পরিবর্তনযোগ্য নয়)</label>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <input style={S.inputReadOnly} type="email" value={user?.email ?? ""} readOnly />
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a4a7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
            </div>

            <button type="submit" className="prof-save-btn" disabled={profileLoading} style={{ ...S.saveBtn, opacity: profileLoading ? 0.75 : 1, cursor: profileLoading ? "not-allowed" : "pointer" }}>
              {profileLoading ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}
            </button>
          </form>
        </div>

        {/* ── SECTION 2: SECURITY ── */}
        <div style={S.card}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <div>
              <p style={S.sectionTitle}>নিরাপত্তা</p>
              <p style={{ ...S.sectionSub, margin: 0 }}>আপনার password পরিবর্তন করুন</p>
            </div>
          </div>

          <form onSubmit={handlePasswordChange}>

            <div style={{ marginBottom: 14 }}>
              <label style={S.label}>বর্তমান PASSWORD</label>
              <div style={{ position: "relative" }}>
                <input className="prof-input" style={{ ...S.input, paddingRight: 40 }} type={showCurrentPw ? "text" : "password"} value={currentPw} onChange={e => setCurrentPw(e.target.value)} placeholder="বর্তমান password" required />
                <button type="button" onClick={() => setShowCurrentPw(p => !p)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  {showCurrentPw
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6060a0" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6060a0" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={S.label}>নতুন PASSWORD</label>
              <div style={{ position: "relative" }}>
                <input className="prof-input" style={{ ...S.input, paddingRight: 40 }} type={showNewPw ? "text" : "password"} value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="কমপক্ষে ৮ অক্ষর" required />
                <button type="button" onClick={() => setShowNewPw(p => !p)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                  {showNewPw
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6060a0" strokeWidth="2" strokeLinecap="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6060a0" strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
              {newPw && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${strength}%`, background: strengthColor, transition: "width 0.3s,background 0.3s", borderRadius: 3 }} />
                  </div>
                  <p style={{ fontSize: 11, color: strengthColor, textAlign: "right", margin: "3px 0 0" }}>
                    {strength <= 25 ? "দুর্বল" : strength <= 50 ? "মধ্যম" : strength <= 75 ? "শক্তিশালী" : "খুব শক্তিশালী"}
                  </p>
                </div>
              )}
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={S.label}>CONFIRM PASSWORD</label>
              <input className="prof-input" style={S.input} type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} placeholder="নতুন password আবার দিন" required />
            </div>

            <button type="submit" className="prof-save-btn" disabled={pwLoading} style={{ ...S.saveBtn, opacity: pwLoading ? 0.75 : 1, cursor: pwLoading ? "not-allowed" : "pointer" }}>
              {pwLoading ? "পরিবর্তন হচ্ছে..." : "Password পরিবর্তন করুন"}
            </button>
          </form>
        </div>

        {/* ── SECTION 3: ACCOUNT INFO ── */}
        <div style={S.card}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <div>
              <p style={S.sectionTitle}>অ্যাকাউন্ট তথ্য</p>
              <p style={{ ...S.sectionSub, margin: 0 }}>আপনার অ্যাকাউন্টের বিস্তারিত</p>
            </div>
          </div>

          <InfoRow label="যোগদানের তারিখ" value={memberSince} />
          <InfoRow label="বর্তমান প্ল্যান" value="Pro Plan" />
          <InfoRow label="অ্যাকাউন্ট স্ট্যাটাস" value="✓ সক্রিয়" />
          <InfoRow label="মেসেজ ব্যবহার" value="১,২৪৭ / ৩,০০০" />
        </div>

        {/* ── SECTION 4: DANGER ZONE ── */}
        <div style={{ ...S.card, border: "1px solid rgba(239,68,68,0.25)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <p style={{ ...S.sectionTitle, color: "#ef4444" }}>Danger Zone</p>
          </div>
          <p style={{ color: "#6060a0", fontSize: 13, margin: "0 0 18px", lineHeight: 1.6 }}>
            অ্যাকাউন্ট মুছে ফেলা একটি স্থায়ী কাজ। সকল তথ্য হারিয়ে যাবে এবং পুনরুদ্ধার করা সম্ভব হবে না।
          </p>

          {!deleteConfirm ? (
            <button className="prof-danger-btn" onClick={() => setDeleteConfirm(true)} style={S.dangerBtn}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ marginRight: 8, verticalAlign: "middle" }}><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
              অ্যাকাউন্ট মুছে ফেলুন
            </button>
          ) : (
            <div style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 10, padding: 20 }}>
              <p style={{ color: "#fca5a5", fontSize: 13, fontWeight: 600, margin: "0 0 14px" }}>
                ⚠️ নিশ্চিত করতে আপনার password দিন:
              </p>
              <input
                className="prof-input"
                style={{ ...S.input, marginBottom: 14 }}
                type="password"
                value={deletePassword}
                onChange={e => setDeletePassword(e.target.value)}
                placeholder="আপনার password"
              />
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={handleDeleteAccount}
                  disabled={deleteLoading}
                  style={{ background: "linear-gradient(135deg,#dc2626,#ef4444)", border: "none", borderRadius: 8, padding: "10px 20px", color: "#fff", fontSize: 13, fontWeight: 700, cursor: deleteLoading ? "not-allowed" : "pointer", opacity: deleteLoading ? 0.75 : 1 }}
                >
                  {deleteLoading ? "মুছে ফেলা হচ্ছে..." : "হ্যাঁ, অ্যাকাউন্ট মুছুন"}
                </button>
                <button
                  onClick={() => { setDeleteConfirm(false); setDeletePassword(""); setDeleteError(""); }}
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "10px 20px", color: "#9090c0", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
                >
                  বাতিল
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

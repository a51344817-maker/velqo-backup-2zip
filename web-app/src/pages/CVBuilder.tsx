import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { FreeToolWrapper } from "../components/FreeToolLayout";

export default function CVBuilder({ onBack }: { onBack: () => void }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("Personal Info");
  const [template, setTemplate] = useState("modern");
  const [cv, setCv] = useState({
    name: "", title: "", email: "", phone: "", address: "", website: "", summary: "",
    experiences: [{ company: "", role: "", duration: "", description: "" }],
    educations: [{ institution: "", degree: "", year: "", grade: "" }],
    skills: [""],
    languages: ["Bangla", "English"],
  });

  const tabs = ["Personal Info", "Experience", "Education", "Skills", "Preview"];

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    tabBar: { display: "flex", gap: "4px", padding: "16px 24px", borderBottom: "1px solid #1e2340", overflowX: "auto" as "auto" },
    content: { padding: "24px" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
    input: { width: "100%", background: "#0a0d1a", border: "1px solid #1e2340", borderRadius: "8px", padding: "10px 12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box" },
    textarea: { width: "100%", background: "#0a0d1a", border: "1px solid #1e2340", borderRadius: "8px", padding: "10px 12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box", resize: "vertical" as "vertical" },
    label: { color: "#9ca3af", fontSize: "13px", display: "block", marginBottom: "6px" },
    btn: { background: "linear-gradient(135deg,#22c55e,#06b6d4)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontWeight: "700", fontSize: "14px", cursor: "pointer" },
    addBtn: { background: "#1a1f35", color: "#22c55e", border: "1px solid #22c55e33", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px", fontWeight: "600" },
  };

  const updateExp = (i: number, field: string, value: string) => {
    const exps = [...cv.experiences];
    exps[i] = { ...exps[i], [field]: value };
    setCv({ ...cv, experiences: exps });
  };

  const updateEdu = (i: number, field: string, value: string) => {
    const edus = [...cv.educations];
    edus[i] = { ...edus[i], [field]: value };
    setCv({ ...cv, educations: edus });
  };

  return (
    <FreeToolWrapper user={user} title="CV / Resume Builder" onBack={onBack}>
      <div style={S.tabBar}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "8px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap", background: activeTab === tab ? "linear-gradient(135deg,#22c55e,#06b6d4)" : "#1a1f35", color: "#fff" }}>{tab}</button>
        ))}
      </div>
      <div style={S.content}>

        {activeTab === "Personal Info" && (
          <div style={{ maxWidth: "680px" }}>
            <div style={S.card}>
              <h3 style={{ margin: "0 0 16px", color: "#22c55e" }}>👤 Personal Information</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div><label style={S.label}>Full Name</label><input value={cv.name} onChange={e => setCv({ ...cv, name: e.target.value })} placeholder="Rahim Khan" style={S.input} /></div>
                <div><label style={S.label}>Job Title</label><input value={cv.title} onChange={e => setCv({ ...cv, title: e.target.value })} placeholder="Software Engineer" style={S.input} /></div>
                <div><label style={S.label}>Email</label><input value={cv.email} onChange={e => setCv({ ...cv, email: e.target.value })} placeholder="email@gmail.com" style={S.input} /></div>
                <div><label style={S.label}>Phone</label><input value={cv.phone} onChange={e => setCv({ ...cv, phone: e.target.value })} placeholder="01711-234567" style={S.input} /></div>
                <div><label style={S.label}>Address</label><input value={cv.address} onChange={e => setCv({ ...cv, address: e.target.value })} placeholder="Dhaka, Bangladesh" style={S.input} /></div>
                <div><label style={S.label}>Website/LinkedIn</label><input value={cv.website} onChange={e => setCv({ ...cv, website: e.target.value })} placeholder="linkedin.com/in/rahim" style={S.input} /></div>
              </div>
              <div style={{ marginTop: "12px" }}>
                <label style={S.label}>Professional Summary</label>
                <textarea value={cv.summary} onChange={e => setCv({ ...cv, summary: e.target.value })} rows={4} placeholder="A brief description about yourself and your career goals..." style={S.textarea} />
              </div>
            </div>
          </div>
        )}

        {activeTab === "Experience" && (
          <div style={{ maxWidth: "680px" }}>
            {cv.experiences.map((exp, i) => (
              <div key={i} style={S.card}>
                <h3 style={{ margin: "0 0 16px", color: "#22c55e" }}>💼 Experience {i + 1}</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                  <div><label style={S.label}>Company</label><input value={exp.company} onChange={e => updateExp(i, "company", e.target.value)} placeholder="Company Name" style={S.input} /></div>
                  <div><label style={S.label}>Role</label><input value={exp.role} onChange={e => updateExp(i, "role", e.target.value)} placeholder="Job Role" style={S.input} /></div>
                  <div><label style={S.label}>Duration</label><input value={exp.duration} onChange={e => updateExp(i, "duration", e.target.value)} placeholder="2022 - Present" style={S.input} /></div>
                </div>
                <label style={S.label}>Description</label>
                <textarea value={exp.description} onChange={e => updateExp(i, "description", e.target.value)} rows={3} placeholder="Describe your responsibilities..." style={S.textarea} />
              </div>
            ))}
            <button onClick={() => setCv({ ...cv, experiences: [...cv.experiences, { company: "", role: "", duration: "", description: "" }] })} style={S.addBtn}>+ Add Experience</button>
          </div>
        )}

        {activeTab === "Education" && (
          <div style={{ maxWidth: "680px" }}>
            {cv.educations.map((edu, i) => (
              <div key={i} style={S.card}>
                <h3 style={{ margin: "0 0 16px", color: "#22c55e" }}>🎓 Education {i + 1}</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div><label style={S.label}>Institution</label><input value={edu.institution} onChange={e => updateEdu(i, "institution", e.target.value)} placeholder="University/College" style={S.input} /></div>
                  <div><label style={S.label}>Degree</label><input value={edu.degree} onChange={e => updateEdu(i, "degree", e.target.value)} placeholder="BSc in CSE" style={S.input} /></div>
                  <div><label style={S.label}>Year</label><input value={edu.year} onChange={e => updateEdu(i, "year", e.target.value)} placeholder="2018-2022" style={S.input} /></div>
                  <div><label style={S.label}>Grade/GPA</label><input value={edu.grade} onChange={e => updateEdu(i, "grade", e.target.value)} placeholder="3.8/4.0" style={S.input} /></div>
                </div>
              </div>
            ))}
            <button onClick={() => setCv({ ...cv, educations: [...cv.educations, { institution: "", degree: "", year: "", grade: "" }] })} style={S.addBtn}>+ Add Education</button>
          </div>
        )}

        {activeTab === "Skills" && (
          <div style={{ maxWidth: "680px" }}>
            <div style={S.card}>
              <h3 style={{ margin: "0 0 16px", color: "#22c55e" }}>⚡ Skills</h3>
              {cv.skills.map((skill, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                  <input value={skill} onChange={e => { const s = [...cv.skills]; s[i] = e.target.value; setCv({ ...cv, skills: s }); }} placeholder="e.g. React, Python, Photoshop" style={{ ...S.input, flex: 1 }} />
                  <button onClick={() => setCv({ ...cv, skills: cv.skills.filter((_, idx) => idx !== i) })} style={{ background: "#2d0a0a", color: "#ef4444", border: "none", borderRadius: "6px", padding: "8px 12px", cursor: "pointer" }}>✕</button>
                </div>
              ))}
              <button onClick={() => setCv({ ...cv, skills: [...cv.skills, ""] })} style={{ ...S.addBtn, marginTop: "8px" }}>+ Add Skill</button>
            </div>
            <div style={S.card}>
              <h3 style={{ margin: "0 0 16px", color: "#22c55e" }}>🌐 Languages</h3>
              {cv.languages.map((lang, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                  <input value={lang} onChange={e => { const l = [...cv.languages]; l[i] = e.target.value; setCv({ ...cv, languages: l }); }} placeholder="Language" style={{ ...S.input, flex: 1 }} />
                </div>
              ))}
              <button onClick={() => setCv({ ...cv, languages: [...cv.languages, ""] })} style={{ ...S.addBtn, marginTop: "8px" }}>+ Add Language</button>
            </div>
          </div>
        )}

        {activeTab === "Preview" && (
          <div>
            <div style={{ background: "#fff", color: "#000", borderRadius: "12px", padding: "40px", maxWidth: "700px", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
              <div style={{ borderBottom: "3px solid #7c3aed", paddingBottom: "20px", marginBottom: "20px" }}>
                <h1 style={{ margin: "0 0 4px", fontSize: "28px", color: "#0a0d1a" }}>{cv.name || "Your Name"}</h1>
                <div style={{ color: "#7c3aed", fontWeight: "600", fontSize: "16px", marginBottom: "8px" }}>{cv.title || "Job Title"}</div>
                <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: "#666", flexWrap: "wrap" as "wrap" }}>
                  {cv.phone && <span>📞 {cv.phone}</span>}
                  {cv.email && <span>✉️ {cv.email}</span>}
                  {cv.address && <span>📍 {cv.address}</span>}
                  {cv.website && <span>🌐 {cv.website}</span>}
                </div>
              </div>
              {cv.summary && <div style={{ marginBottom: "20px" }}><h3 style={{ color: "#7c3aed", marginBottom: "8px" }}>Summary</h3><p style={{ color: "#444", lineHeight: "1.6" }}>{cv.summary}</p></div>}
              {cv.experiences.some(e => e.company) && (
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ color: "#7c3aed", marginBottom: "12px" }}>Experience</h3>
                  {cv.experiences.filter(e => e.company).map((exp, i) => (
                    <div key={i} style={{ marginBottom: "12px" }}>
                      <div style={{ fontWeight: "700" }}>{exp.role}</div>
                      <div style={{ color: "#7c3aed", fontSize: "13px" }}>{exp.company} • {exp.duration}</div>
                      <div style={{ color: "#444", fontSize: "13px", marginTop: "4px" }}>{exp.description}</div>
                    </div>
                  ))}
                </div>
              )}
              {cv.skills.some(s => s) && (
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ color: "#7c3aed", marginBottom: "12px" }}>Skills</h3>
                  <div style={{ display: "flex", flexWrap: "wrap" as "wrap", gap: "8px" }}>
                    {cv.skills.filter(s => s).map((skill, i) => (
                      <span key={i} style={{ background: "#f3e8ff", color: "#7c3aed", padding: "4px 12px", borderRadius: "20px", fontSize: "13px" }}>{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <button style={{ ...S.btn, flex: 1 }}>📄 Download PDF</button>
              <button style={{ flex: 1, background: "#1a1f35", color: "#06b6d4", border: "1px solid #06b6d433", borderRadius: "8px", padding: "12px", fontWeight: "600", cursor: "pointer" }}>🖨️ Print</button>
            </div>
          </div>
        )}
      </div>
    </FreeToolWrapper>
  );
}

import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import robotImg from "../../assets/velqo-robot.jpeg";

const faqs = [
  { q: "ডেলিভারি কত দিনে হয়?", a: "ঢাকায় ২৪ ঘণ্টা, বাইরে ৩-৫ কার্যদিবস।" },
  { q: "রিটার্ন পলিসি কী?", a: "৭ দিনের মধ্যে পণ্য ফেরত দেওয়া যাবে।" },
  { q: "পেমেন্ট কীভাবে করবো?", a: "bKash, Nagad, Card এবং COD গ্রহণ করা হয়।" },
];

export default function ChatbotDash() {
  const [botName, setBotName] = useState("Velqo AI 2.0 Bot");
  const [personality, setPersonality] = useState("friendly");
  const [faqdList, setFaqList] = useState(faqs);
  const [newQ, setNewQ] = useState(""); const [newA, setNewA] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { from: "bot", text: "হ্যালো! আমি Velqo AI 2.0 Bot। কীভাবে সাহায্য করতে পারি?" }
  ]);
  const [tab, setTab] = useState<"setup" | "faqs" | "preview" | "history">("setup");

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatHistory(h => [...h, { from: "user", text: userMsg }]);
    setChatInput("");
    const faqMatch = faqdList.find(f => userMsg.toLowerCase().includes(f.q.slice(0, 6).toLowerCase()));
    setTimeout(() => {
      setChatHistory(h => [...h, { from: "bot", text: faqMatch ? faqMatch.a : "ধন্যবাদ আপনার প্রশ্নের জন্য! আমাদের টিম শীঘ্রই যোগাযোগ করবে।" }]);
    }, 600);
  };

  return (
    <DashboardLayout title="AI Chatbot">
      <style>{`.tab-btn{background:transparent;border:1px solid transparent;border-radius:8px;padding:8px 18px;color:#6060a0;cursor:pointer;font-size:13px;font-weight:600;transition:all 0.2s}.tab-btn.active{background:rgba(124,58,237,0.12);border-color:rgba(124,58,237,0.4);color:#a78bfa}`}</style>

      <div style={{ background: "linear-gradient(135deg,rgba(124,58,237,0.12),rgba(79,70,229,0.08))", border: "1px solid rgba(124,58,237,0.3)", borderRadius: 18, padding: 24, marginBottom: 24, display: "flex", alignItems: "center", gap: 20 }}>
        <img src={robotImg} alt="bot" style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(139,92,246,0.5)" }} />
        <div>
          <div style={{ fontWeight: 800, color: "white", fontSize: 18 }}>{botName}</div>
          <div style={{ color: "#a78bfa", fontSize: 13 }}>AI-Powered Customer Service Bot</div>
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <span style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", color: "#22c55e", padding: "3px 10px", borderRadius: 8, fontSize: 12 }}>● Active</span>
            <span style={{ color: "#6060a0", fontSize: 12 }}>Personality: {personality}</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {(["setup", "faqs", "preview", "history"] as const).map(t => (
          <button key={t} className={`tab-btn ${tab === t ? "active" : ""}`} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>{t}</button>
        ))}
      </div>

      {tab === "setup" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 24 }}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 20 }}>Bot Configuration</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Bot Name</div>
                <input className="input-dark" value={botName} onChange={e => setBotName(e.target.value)} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Personality</div>
                <select value={personality} onChange={e => setPersonality(e.target.value)} className="input-dark" style={{ cursor: "pointer" }}>
                  <option value="friendly">Friendly & Helpful</option>
                  <option value="professional">Professional</option>
                  <option value="casual">Casual & Fun</option>
                  <option value="formal">Formal</option>
                </select>
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Welcome Message</div>
                <textarea className="input-dark" style={{ minHeight: 80, resize: "vertical" }} defaultValue={`হ্যালো! আমি ${botName}। কীভাবে সাহায্য করতে পারি?`} />
              </div>
              <button className="btn-primary" style={{ padding: "12px" }}>Save Configuration</button>
            </div>
          </div>
          <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 24 }}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 20 }}>Performance Stats</div>
            {[{ l: "Chats Today", v: "234" }, { l: "Resolved", v: "198 (85%)" }, { l: "Avg Response Time", v: "0.3s" }, { l: "Customer Satisfaction", v: "94%" }].map(s => (
              <div key={s.l} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(139,92,246,0.07)" }}>
                <span style={{ color: "#6060a0", fontSize: 14 }}>{s.l}</span>
                <span style={{ fontWeight: 700, color: "white" }}>{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "faqs" && (
        <div>
          <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 14, padding: 24, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, color: "white", marginBottom: 16 }}>Add FAQ</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input className="input-dark" value={newQ} onChange={e => setNewQ(e.target.value)} placeholder="প্রশ্ন লিখুন..." />
              <textarea className="input-dark" value={newA} onChange={e => setNewA(e.target.value)} placeholder="উত্তর লিখুন..." style={{ minHeight: 80, resize: "vertical" }} />
              <button className="btn-primary" onClick={() => { if (newQ && newA) { setFaqList(f => [...f, { q: newQ, a: newA }]); setNewQ(""); setNewA(""); } }} style={{ alignSelf: "flex-start", padding: "10px 24px" }}>Add FAQ</button>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {faqdList.map((f, i) => (
              <div key={i} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.12)", borderRadius: 12, padding: "16px 20px" }}>
                <div style={{ fontWeight: 600, color: "#a78bfa", marginBottom: 6, fontSize: 14 }}>Q: {f.q}</div>
                <div style={{ color: "#8080b0", fontSize: 13, lineHeight: 1.6 }}>A: {f.a}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "preview" && (
        <div style={{ maxWidth: 440, margin: "0 auto" }}>
          <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 20, overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
              <img src={robotImg} alt="bot" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
              <div>
                <div style={{ fontWeight: 700, color: "white" }}>{botName}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>● Online</div>
              </div>
            </div>
            <div style={{ padding: 16, minHeight: 280, maxHeight: 280, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
              {chatHistory.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "80%", background: m.from === "user" ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "rgba(255,255,255,0.06)", border: m.from === "bot" ? "1px solid rgba(139,92,246,0.2)" : "none", borderRadius: 14, padding: "10px 14px", color: "white", fontSize: 13, lineHeight: 1.5 }}>{m.text}</div>
                </div>
              ))}
            </div>
            <div style={{ padding: "12px 14px", borderTop: "1px solid rgba(139,92,246,0.1)", display: "flex", gap: 8 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Type a message..." className="input-dark" style={{ flex: 1, fontSize: 13 }} />
              <button onClick={sendChat} className="btn-primary" style={{ padding: "0 16px", height: 42 }}>Send</button>
            </div>
          </div>
          <p style={{ textAlign: "center", color: "#4040a0", fontSize: 12, marginTop: 12 }}>This is a live preview of your chatbot</p>
        </div>
      )}

      {tab === "history" && (
        <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, overflow: "hidden" }}>
          <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(139,92,246,0.1)", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700, color: "white" }}>Chat History</span>
            <span style={{ color: "#6060a0", fontSize: 13 }}>Last 7 days</span>
          </div>
          {[{ name: "Rafiq Ahmed", last: "ডেলিভারি কত দিনে হয়?", time: "2m ago", resolved: true },
            { name: "Mona Islam", last: "রিটার্ন করতে চাই", time: "15m ago", resolved: false },
            { name: "Ali Hassan", last: "পেমেন্ট কীভাবে?", time: "1h ago", resolved: true },
            { name: "Sara Begum", last: "নতুন অর্ডার দিতে চাই", time: "3h ago", resolved: true }].map((c, i) => (
            <div key={i} style={{ padding: "14px 24px", borderBottom: "1px solid rgba(139,92,246,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white" }}>{c.name[0]}</div>
                <div>
                  <div style={{ fontWeight: 600, color: "white", fontSize: 14 }}>{c.name}</div>
                  <div style={{ color: "#6060a0", fontSize: 12 }}>{c.last}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, color: "#4040a0", marginBottom: 4 }}>{c.time}</div>
                <span style={{ fontSize: 11, background: c.resolved ? "rgba(34,197,94,0.1)" : "rgba(245,158,11,0.1)", color: c.resolved ? "#22c55e" : "#f59e0b", padding: "2px 8px", borderRadius: 6 }}>{c.resolved ? "Resolved" : "Open"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}

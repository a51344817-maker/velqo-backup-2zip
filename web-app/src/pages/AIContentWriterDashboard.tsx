import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const tabs = ["Overview", "Blog Post", "Social Caption", "Product Description", "Ad Copy", "Email Template", "Saved Content"];

const contentTypes = [
  { icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png", label: "Blog Post",           desc: "Long-form articles" },
  { icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png", label: "Social Caption",      desc: "FB, IG, TikTok" },
  { icon: "https://cdn-icons-png.flaticon.com/512/2331/2331717.png", label: "Product Description", desc: "E-commerce" },
  { icon: "https://cdn-icons-png.flaticon.com/512/4384/4384274.png", label: "Ad Copy",             desc: "Facebook & Google Ads" },
  { icon: "https://cdn-icons-png.flaticon.com/512/561/561127.png",   label: "Email Template",      desc: "Marketing emails" },
];

const savedContent = [
  { title: "Eid Sale Facebook Post", type: "Social Caption", date: "May 20", platform: "Facebook" },
  { title: "Summer Collection Blog", type: "Blog Post", date: "May 18", platform: "Blog" },
  { title: "Product Launch Ad", type: "Ad Copy", date: "May 15", platform: "Google Ads" },
];

export default function AIContentWriterDashboard({ onBack: _onBack }: { onBack?: () => void }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");
  const [language, setLanguage] = useState("English");
  const [platform, setPlatform] = useState("Facebook");
  const [productName, setProductName] = useState("");
  const [productFeatures, setProductFeatures] = useState("");
  const [adGoal, setAdGoal] = useState("Sales");
  const [emailSubject, setEmailSubject] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState("");
  const [copied, setCopied] = useState(false);

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    tabBar: { display: "flex", gap: "4px", padding: "16px 24px", borderBottom: "1px solid #1e2340", overflowX: "auto" as "auto" },
    content: { padding: "24px" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
    input: { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box" },
    textarea: { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box", resize: "vertical" as "vertical" },
    btn: { background: "linear-gradient(135deg,#7c3aed,#06b6d4)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontWeight: "700", fontSize: "14px", cursor: "pointer", width: "100%" },
    label: { color: "#9ca3af", fontSize: "13px", display: "block", marginBottom: "6px" },
    resultBox: { background: "#0a0d1a", border: "1px solid #7c3aed44", borderRadius: "12px", padding: "20px", minHeight: "150px", color: "#e2e8f0", fontSize: "14px", lineHeight: "1.7", whiteSpace: "pre-wrap" as "pre-wrap", marginTop: "16px" },
  };

  const tones = ["Professional", "Casual", "Funny", "Inspiring", "Urgent"];
  const languages = ["English", "Bangla", "Hindi"];
  const platforms = ["Facebook", "Instagram", "TikTok", "LinkedIn", "Twitter"];
  const adGoals = ["Sales", "Brand Awareness", "Lead Generation", "App Install"];

  const mockGenerate = async (type: string) => {
    setIsGenerating(true);
    setGeneratedContent("");
    await new Promise(r => setTimeout(r, 1500));
    const results: Record<string, string> = {
      blog: `# ${topic || "The Ultimate Guide"}\n\nIn today's fast-paced digital world, businesses need smarter solutions to stay ahead. ${topic || "This topic"} has become one of the most important aspects of modern business growth.\n\n## Why It Matters\n\nWith the right approach, you can transform your business results dramatically.\n\n## Key Benefits\n\n1. Save time and resources\n2. Increase engagement by up to 300%\n3. Reach your target audience effectively\n\n## Conclusion\n\nStart implementing these strategies today and watch your business grow!`,
      caption: `✨ ${topic || "Amazing content"} just dropped! 🚀\n\nAre you ready to take your ${platform} game to the next level? 💪\n\n👇 Comment below and let us know your thoughts!\n\n#${(topic || "trending").replace(/ /g, "")} #viral #${platform.toLowerCase()} #growth #success`,
      product: `🌟 Introducing ${productName || "Our Amazing Product"}!\n\n${productFeatures || "Premium quality, unmatched performance."}\n\n✅ Why choose us?\n• Superior quality guaranteed\n• Fast delivery nationwide\n• 100% customer satisfaction\n• Best price in market\n\n🛒 Order now and get FREE delivery!\n📞 Message us to place your order today!`,
      ad: `🔥 LIMITED TIME OFFER! 🔥\n\n${adGoal === "Sales" ? "HUGE SALE — Up to 50% OFF!" : adGoal === "Lead Generation" ? "Get Your FREE Consultation Today!" : "Discover Something Amazing!"}\n\n${topic || "Our product/service"} is exactly what you've been looking for.\n\n✅ Trusted by 50,000+ customers\n✅ Results guaranteed\n✅ Easy to get started\n\n👉 Click NOW — Offer ends soon!`,
      email: `Subject: ${emailSubject || "Special Offer Just For You!"}\n\nDear Valued Customer,\n\nWe hope this email finds you well. We have an exciting update!\n\n${topic || "We're thrilled to announce our latest offer."}\n\nHere's what you'll get:\n• Exclusive benefits\n• Special pricing\n• Priority support\n\nDon't miss out — limited time only.\n\nBest regards,\nVelqo AI 2.0 Team`,
    };
    const map: Record<string, string> = { "Blog Post": "blog", "Social Caption": "caption", "Product Description": "product", "Ad Copy": "ad", "Email Template": "email" };
    setGeneratedContent(results[map[type] || "caption"] || results.caption);
    setIsGenerating(false);
  };

  const copyContent = () => {
    if (generatedContent) {
      navigator.clipboard?.writeText(generatedContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const renderForm = (type: string) => (
    <div style={{ maxWidth: "700px" }}>
      <h2 style={{ marginBottom: "24px" }}>✍️ {type}</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div><label style={S.label}>Topic / Subject</label><input value={topic} onChange={e => setTopic(e.target.value)} placeholder={`Enter topic for your ${type.toLowerCase()}...`} style={S.input} /></div>
        {type === "Product Description" && (<>
          <div><label style={S.label}>Product Name</label><input value={productName} onChange={e => setProductName(e.target.value)} placeholder="e.g. Silk Saree Collection" style={S.input} /></div>
          <div><label style={S.label}>Key Features</label><textarea value={productFeatures} onChange={e => setProductFeatures(e.target.value)} rows={3} placeholder="e.g. 100% pure silk, handwoven..." style={S.textarea} /></div>
        </>)}
        {type === "Email Template" && (<div><label style={S.label}>Email Subject</label><input value={emailSubject} onChange={e => setEmailSubject(e.target.value)} placeholder="e.g. Exclusive Eid Sale — 50% OFF!" style={S.input} /></div>)}
        {type === "Ad Copy" && (<div><label style={S.label}>Ad Goal</label><div style={{ display: "flex", gap: "8px", flexWrap: "wrap" as "wrap" }}>{adGoals.map(g => (<button key={g} onClick={() => setAdGoal(g)} style={{ background: adGoal === g ? "linear-gradient(135deg,#7c3aed,#06b6d4)" : "#1a1f35", color: "#fff", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", cursor: "pointer" }}>{g}</button>))}</div></div>)}
        {type === "Social Caption" && (<div><label style={S.label}>Platform</label><div style={{ display: "flex", gap: "8px", flexWrap: "wrap" as "wrap" }}>{platforms.map(p => (<button key={p} onClick={() => setPlatform(p)} style={{ background: platform === p ? "linear-gradient(135deg,#7c3aed,#06b6d4)" : "#1a1f35", color: "#fff", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", cursor: "pointer" }}>{p}</button>))}</div></div>)}
        <div><label style={S.label}>Tone</label><div style={{ display: "flex", gap: "8px", flexWrap: "wrap" as "wrap" }}>{tones.map(t => (<button key={t} onClick={() => setTone(t)} style={{ background: tone === t ? "linear-gradient(135deg,#7c3aed,#06b6d4)" : "#1a1f35", color: "#fff", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", cursor: "pointer" }}>{t}</button>))}</div></div>
        <div><label style={S.label}>Language</label><div style={{ display: "flex", gap: "8px" }}>{languages.map(l => (<button key={l} onClick={() => setLanguage(l)} style={{ background: language === l ? "linear-gradient(135deg,#7c3aed,#06b6d4)" : "#1a1f35", color: "#fff", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", cursor: "pointer" }}>{l}</button>))}</div></div>
        <button onClick={() => mockGenerate(type)} style={{ ...S.btn, opacity: isGenerating ? 0.7 : 1 }}>{isGenerating ? "⏳ Generating..." : "✨ Generate with AI"}</button>
        {generatedContent && (<>
          <div style={S.resultBox}>{generatedContent}</div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={copyContent} style={{ flex: 1, background: "#1a1f35", color: copied ? "#22c55e" : "#a78bfa", border: "1px solid #a78bfa33", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>{copied ? "✅ Copied!" : "📋 Copy Content"}</button>
            <button onClick={() => setGeneratedContent("")} style={{ flex: 1, background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px" }}>🔄 Regenerate</button>
          </div>
        </>)}
      </div>
    </div>
  );

  return (
    <DashboardLayout title="AI Content Writer">
      <div style={S.tabBar}>
        {tabs.map(tab => (<button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "8px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap", background: activeTab === tab ? "linear-gradient(135deg,#7c3aed,#06b6d4)" : "#1a1f35", color: "#fff" }}>{tab}</button>))}
      </div>
      <div style={S.content}>
        {activeTab === "Overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "24px" }}>
              {[
                { label: "Content Created",  value: "248",     icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png", color: "#7c3aed" },
                { label: "Words Generated",  value: "124K",    icon: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png", color: "#06b6d4" },
                { label: "Time Saved",       value: "96 hrs",  icon: "https://cdn-icons-png.flaticon.com/512/2088/2088617.png", color: "#f59e0b" },
                { label: "Languages",        value: "3",       icon: "https://cdn-icons-png.flaticon.com/512/740/740922.png",   color: "#22c55e" },
              ].map(s => (
                <div key={s.label} style={S.card}>
                  <img src={s.icon} alt={s.label} style={{ width: 36, height: 36, objectFit: "contain", marginBottom: "8px", filter: `drop-shadow(0 0 8px ${s.color})` }} />
                  <div style={{ fontSize: "24px", fontWeight: "800", color: "#7c3aed" }}>{s.value}</div>
                  <div style={{ color: "#9ca3af", fontSize: "13px" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <h3 style={{ marginBottom: "16px", color: "#a78bfa" }}>🚀 Quick Create</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "12px", marginBottom: "24px" }}>
              {contentTypes.map(ct => (
                <div key={ct.label} onClick={() => setActiveTab(ct.label)} style={{ ...S.card, textAlign: "center", cursor: "pointer" }} onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.border = "1px solid #7c3aed"} onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.border = "1px solid #1e2340"}>
                  <img src={ct.icon} alt={ct.label} style={{ width: 32, height: 32, objectFit: "contain", marginBottom: "8px", filter: "drop-shadow(0 0 6px #7c3aed)" }} />
                  <div style={{ fontWeight: "600", fontSize: "13px" }}>{ct.label}</div>
                  <div style={{ color: "#9ca3af", fontSize: "12px" }}>{ct.desc}</div>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={{ margin: "0 0 16px", color: "#a78bfa" }}>📁 Recent Content</h3>
              {savedContent.map((c, i) => (<div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < savedContent.length - 1 ? "1px solid #1e2340" : "none" }}><div><div style={{ fontWeight: "600" }}>{c.title}</div><div style={{ color: "#9ca3af", fontSize: "13px" }}>{c.type} • {c.date}</div></div><div style={{ background: "#1a1f35", color: "#a78bfa", padding: "4px 12px", borderRadius: "6px", fontSize: "12px" }}>{c.platform}</div></div>))}
            </div>
          </div>
        )}
        {activeTab === "Blog Post" && renderForm("Blog Post")}
        {activeTab === "Social Caption" && renderForm("Social Caption")}
        {activeTab === "Product Description" && renderForm("Product Description")}
        {activeTab === "Ad Copy" && renderForm("Ad Copy")}
        {activeTab === "Email Template" && renderForm("Email Template")}
        {activeTab === "Saved Content" && (
          <div>
            <h2 style={{ marginBottom: "24px" }}>📁 Saved Content</h2>
            {savedContent.map((c, i) => (<div key={i} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}><div><div style={{ fontWeight: "600", marginBottom: "4px" }}>{c.title}</div><div style={{ color: "#9ca3af", fontSize: "13px" }}>{c.type} • {c.date}</div></div><div style={{ display: "flex", gap: "8px" }}><div style={{ background: "#1a1f35", color: "#a78bfa", padding: "4px 12px", borderRadius: "6px", fontSize: "12px" }}>{c.platform}</div><button style={{ background: "#1a1f35", color: "#06b6d4", border: "1px solid #06b6d433", borderRadius: "6px", padding: "4px 12px", fontSize: "12px", cursor: "pointer" }}>Edit</button><button style={{ background: "#1a1f35", color: "#22c55e", border: "1px solid #22c55e33", borderRadius: "6px", padding: "4px 12px", fontSize: "12px", cursor: "pointer" }}>Copy</button></div></div>))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

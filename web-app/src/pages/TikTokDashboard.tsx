import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const TIKTOK_API_KEY = "YOUR_TIKTOK_API_KEY_HERE"; // এখানে পরে key বসাবেন

const tabs = ["Overview", "Schedule Post", "Comment Manager", "Hashtag Finder", "Viral Sound Finder", "Caption Generator", "Analytics"];

const mockStats = [
  { label: "Total Videos", value: "87",   icon: "https://cdn-icons-png.flaticon.com/512/3046/3046121.png", color: "#ff0050" },
  { label: "Total Views",  value: "3.4M", icon: "https://cdn-icons-png.flaticon.com/512/709/709612.png",   color: "#00f2ea" },
  { label: "Followers",    value: "92.1K",icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png", color: "#a855f7" },
  { label: "Likes",        value: "540K", icon: "https://cdn-icons-png.flaticon.com/512/833/833472.png",   color: "#f59e0b" },
];

const mockPosts = [
  { title: "Morning Routine 2025 🌅", date: "May 25, 7:00 AM", status: "Scheduled" },
  { title: "5 Life Hacks You Must Try", date: "May 26, 6:00 PM", status: "Scheduled" },
  { title: "Day in My Life Vlog", date: "May 28, 9:00 AM", status: "Draft" },
];

const mockComments = [
  { user: "rifat_official", comment: "🔥🔥🔥 fire content!", replied: false },
  { user: "tasneem.bd", comment: "Can you do a tutorial on this?", replied: true },
  { user: "mdnahid2025", comment: "Followed! Keep posting bhai", replied: false },
];

const mockSounds = [
  { name: "Calm Down - Rema", uses: "45M", trend: "🔥 Hot" },
  { name: "Flowers - Miley Cyrus", uses: "38M", trend: "📈 Rising" },
  { name: "Rich Flex - Drake", uses: "52M", trend: "🔥 Hot" },
  { name: "Unholy - Sam Smith", uses: "29M", trend: "📈 Rising" },
  { name: "Levitating - Dua Lipa", uses: "61M", trend: "⭐ Classic" },
];

const mockHashtags = ["#fyp", "#viral", "#trending", "#foryou", "#tiktok", "#explore", "#growontiktok", "#contentcreator", "#fypシ", "#viralvideo", "#reels", "#video"];

export default function TikTokDashboard({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [postTitle, setPostTitle] = useState("");
  const [postDate, setPostDate] = useState("");
  const [caption, setCaption] = useState("");
  const [autoReply, setAutoReply] = useState("Thanks for watching! Follow for more 🎵✨");
  const [autoReplyEnabled, setAutoReplyEnabled] = useState(false);
  const [captionTopic, setCaptionTopic] = useState("");
  const [generatedCaption, setGeneratedCaption] = useState("");
  const [captionTone, setCaptionTone] = useState("Funny 😂");
  const [isGenerating, setIsGenerating] = useState(false);
  const [comments, setComments] = useState(mockComments);

  const S: Record<string, React.CSSProperties> = {
    page: { background: "#0a0d1a", minHeight: "100vh", fontFamily: "'Inter',sans-serif", color: "#fff" },
    topBar: { background: "#0f1223", borderBottom: "1px solid #1e2340", padding: "16px 24px", display: "flex", alignItems: "center", gap: "12px" },
    backBtn: { background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", fontSize: "13px" },
    connectBtn: { marginLeft: "auto", background: "linear-gradient(135deg,#ff0050,#00f2ea)", padding: "8px 18px", borderRadius: "8px", fontSize: "13px", fontWeight: "600", cursor: "pointer", border: "none", color: "#fff" },
    tabBar: { display: "flex", gap: "4px", padding: "16px 24px", borderBottom: "1px solid #1e2340", overflowX: "auto" as "auto" },
    content: { padding: "24px" },
    card: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", marginBottom: "16px" },
    statGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "24px" },
    statCard: { background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px" },
    input: { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box" },
    textarea: { width: "100%", background: "#0f1223", border: "1px solid #1e2340", borderRadius: "8px", padding: "12px", color: "#fff", fontSize: "14px", boxSizing: "border-box" as "border-box", resize: "vertical" as "vertical" },
    btn: { background: "linear-gradient(135deg,#ff0050,#00f2ea)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontWeight: "700", fontSize: "14px", cursor: "pointer", width: "100%" },
    label: { color: "#9ca3af", fontSize: "13px", display: "block", marginBottom: "6px" },
    sectionTitle: { margin: "0 0 16px", color: "#00f2ea", fontSize: "18px", fontWeight: "700" },
  };

  const generateCaption = async () => {
    if (!captionTopic) return;
    setIsGenerating(true);
    await new Promise(r => setTimeout(r, 1200));
    const captions: Record<string, string> = {
      "Funny 😂": `POV: When you finally figured out the secret 😂😂 #fyp #viral #trending #foryou\n\nDouble tap if this is you! 👇`,
      "Inspiring 💪": `Every day is a new chance to grow 💪✨ Keep pushing, keep grinding!\n\n#motivation #inspiration #fyp #growontiktok`,
      "Casual 😎": `just vibing and doing my thing 😎 come along for the ride!\n\n#fyp #viral #contentcreator #tiktok`,
      "Professional 🎯": `Sharing professional insights on ${captionTopic}. Stay tuned for more value-packed content!\n\n#professional #tips #fyp #trending`,
    };
    setGeneratedCaption(captions[captionTone] || captions["Casual 😎"]);
    setIsGenerating(false);
  };

  const replyToComment = (index: number) => {
    const updated = [...comments];
    updated[index].replied = true;
    setComments(updated);
  };

  return (
    <DashboardLayout title="TikTok Automation">
      {/* API Notice */}
      <div style={{ background: "#1a1a00", border: "1px solid #f59e0b44", margin: "0 0 0 0", marginBottom: "0", borderRadius: "10px", padding: "12px 16px", fontSize: "13px", color: "#f59e0b", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span>⚠️ TikTok API key এখনো যোগ হয়নি। API key বসান — তারপর সব ফিচার live কাজ করবে।</span>
        <button style={S.connectBtn}>🔗 Connect TikTok Account</button>
      </div>

      {/* Tabs */}
      <div style={S.tabBar}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "8px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: "600", whiteSpace: "nowrap",
            background: activeTab === tab ? "linear-gradient(135deg,#ff0050,#00f2ea)" : "#1a1f35", color: "#fff",
          }}>{tab}</button>
        ))}
      </div>

      <div style={S.content}>

        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <div>
            <div style={S.statGrid}>
              {mockStats.map(s => (
                <div key={s.label} style={S.statCard}>
                  <img src={s.icon} alt={s.label} style={{ width: 36, height: 36, objectFit: "contain", marginBottom: "8px", filter: `drop-shadow(0 0 8px ${s.color})` }} />
                  <div style={{ fontSize: "24px", fontWeight: "800", color: "#ff0050" }}>{s.value}</div>
                  <div style={{ color: "#9ca3af", fontSize: "13px" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={S.card}>
              <h3 style={S.sectionTitle}>📅 Upcoming Scheduled Posts</h3>
              {mockPosts.map((v, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < mockPosts.length - 1 ? "1px solid #1e2340" : "none" }}>
                  <div>
                    <div style={{ fontWeight: "600" }}>{v.title}</div>
                    <div style={{ color: "#9ca3af", fontSize: "13px" }}>{v.date}</div>
                  </div>
                  <div style={{ background: v.status === "Scheduled" ? "#052e16" : "#1a1a2e", color: v.status === "Scheduled" ? "#22c55e" : "#a78bfa", padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                    {v.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEDULE POST */}
        {activeTab === "Schedule Post" && (
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{ marginBottom: "24px" }}>📅 Schedule a TikTok Post</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div><label style={S.label}>Post Title / Description</label><input value={postTitle} onChange={e => setPostTitle(e.target.value)} placeholder="What's your video about?" style={S.input} /></div>
              <div><label style={S.label}>Caption with Hashtags</label><textarea value={caption} onChange={e => setCaption(e.target.value)} rows={3} placeholder="#viral #trending #fyp" style={S.textarea} /></div>
              <div><label style={S.label}>Schedule Date & Time</label><input type="datetime-local" value={postDate} onChange={e => setPostDate(e.target.value)} style={S.input} /></div>
              <div>
                <label style={S.label}>Upload Video</label>
                <div style={{ border: "2px dashed #1e2340", borderRadius: "8px", padding: "32px", textAlign: "center", color: "#9ca3af", cursor: "pointer" }}>🎵 Click to upload TikTok video</div>
              </div>
              <button style={S.btn}>▶ Schedule Post</button>
            </div>
          </div>
        )}

        {/* COMMENT MANAGER */}
        {activeTab === "Comment Manager" && (
          <div>
            <h2 style={{ marginBottom: "16px" }}>💬 Comment Manager</h2>
            <div style={S.card}>
              <h3 style={{ margin: "0 0 12px", fontSize: "14px", color: "#9ca3af" }}>Auto-Reply Message</h3>
              <textarea value={autoReply} onChange={e => setAutoReply(e.target.value)} rows={3} style={S.textarea} />
              <div style={{ display: "flex", gap: "10px", marginTop: "12px", alignItems: "center" }}>
                <button onClick={() => setAutoReplyEnabled(!autoReplyEnabled)} style={{ background: autoReplyEnabled ? "#052e16" : "linear-gradient(135deg,#ff0050,#00f2ea)", color: autoReplyEnabled ? "#22c55e" : "#fff", border: "none", borderRadius: "8px", padding: "10px 20px", fontWeight: "600", cursor: "pointer" }}>
                  {autoReplyEnabled ? "✅ Auto-Reply ON" : "Enable Auto-Reply"}
                </button>
                <button style={{ background: "#1a1f35", color: "#9ca3af", border: "1px solid #1e2340", borderRadius: "8px", padding: "10px 20px", cursor: "pointer" }} onClick={() => setComments(comments.map(c => ({ ...c, replied: true })))}>
                  Reply to All Pending
                </button>
              </div>
            </div>
            {comments.map((c, i) => (
              <div key={i} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: "600", marginBottom: "4px" }}>@{c.user}</div>
                  <div style={{ color: "#9ca3af", fontSize: "14px" }}>{c.comment}</div>
                </div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <div style={{ background: c.replied ? "#052e16" : "#1a1a2e", color: c.replied ? "#22c55e" : "#a78bfa", padding: "4px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: "600" }}>
                    {c.replied ? "✅ Replied" : "⏳ Pending"}
                  </div>
                  {!c.replied && <button onClick={() => replyToComment(i)} style={{ background: "#1a1f35", color: "#00f2ea", border: "1px solid #00f2ea44", borderRadius: "6px", padding: "4px 12px", fontSize: "12px", cursor: "pointer" }}>Reply</button>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* HASHTAG FINDER */}
        {activeTab === "Hashtag Finder" && (
          <div style={{ maxWidth: "700px" }}>
            <h2 style={{ marginBottom: "24px" }}>🔍 TikTok Hashtag Finder</h2>
            <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
              <input placeholder="Enter your video topic..." style={{ ...S.input, flex: 1 }} />
              <button style={{ background: "linear-gradient(135deg,#ff0050,#00f2ea)", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontWeight: "700", cursor: "pointer" }}>Find</button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {mockHashtags.map(tag => (
                <div key={tag} onClick={() => navigator.clipboard?.writeText(tag)} style={{ background: "#0f1223", border: "1px solid #ff005033", borderRadius: "8px", padding: "8px 14px", color: "#ff0050", fontSize: "14px", fontWeight: "600", cursor: "pointer" }} title="Click to copy">
                  {tag}
                </div>
              ))}
            </div>
            <p style={{ color: "#9ca3af", fontSize: "13px", marginTop: "12px" }}>💡 Hashtag এ ক্লিক করলে copy হবে</p>
          </div>
        )}

        {/* VIRAL SOUND FINDER */}
        {activeTab === "Viral Sound Finder" && (
          <div style={{ maxWidth: "700px" }}>
            <h2 style={{ marginBottom: "24px" }}>🎵 Viral Sound Finder</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {mockSounds.map((sound, i) => (
                <div key={i} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "40px", height: "40px", background: "linear-gradient(135deg,#ff0050,#00f2ea)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>🎵</div>
                    <div>
                      <div style={{ fontWeight: "600" }}>{sound.name}</div>
                      <div style={{ color: "#9ca3af", fontSize: "13px" }}>{sound.uses} uses</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ color: "#f59e0b", fontSize: "13px" }}>{sound.trend}</span>
                    <button style={{ background: "#1a1f35", color: "#00f2ea", border: "1px solid #00f2ea33", borderRadius: "6px", padding: "6px 14px", fontSize: "12px", cursor: "pointer" }}>Use This</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CAPTION GENERATOR */}
        {activeTab === "Caption Generator" && (
          <div style={{ maxWidth: "600px" }}>
            <h2 style={{ marginBottom: "24px" }}>✍️ AI Caption Generator</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div><label style={S.label}>What is your video about?</label><input value={captionTopic} onChange={e => setCaptionTopic(e.target.value)} placeholder="e.g. morning routine, cooking, travel vlog" style={S.input} /></div>
              <div>
                <label style={S.label}>Tone</label>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {["Funny 😂", "Inspiring 💪", "Casual 😎", "Professional 🎯"].map(t => (
                    <button key={t} onClick={() => setCaptionTone(t)} style={{ background: captionTone === t ? "linear-gradient(135deg,#ff0050,#00f2ea)" : "#1a1f35", color: "#fff", border: "1px solid #1e2340", borderRadius: "8px", padding: "8px 14px", fontSize: "13px", cursor: "pointer" }}>{t}</button>
                  ))}
                </div>
              </div>
              <button onClick={generateCaption} style={{ ...S.btn, opacity: isGenerating ? 0.7 : 1 }}>
                {isGenerating ? "⏳ Generating..." : "✨ Generate Caption with AI"}
              </button>
              <div style={{ background: "#0f1223", border: "1px solid #1e2340", borderRadius: "12px", padding: "20px", minHeight: "100px", color: generatedCaption ? "#fff" : "#9ca3af", fontSize: "14px", whiteSpace: "pre-wrap" }}>
                {generatedCaption || "Generated caption will appear here with hashtags..."}
              </div>
              {generatedCaption && (
                <button onClick={() => navigator.clipboard?.writeText(generatedCaption)} style={{ background: "#1a1f35", color: "#00f2ea", border: "1px solid #00f2ea33", borderRadius: "8px", padding: "10px", cursor: "pointer", fontSize: "13px" }}>
                  📋 Copy Caption
                </button>
              )}
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {activeTab === "Analytics" && (
          <div>
            <h2 style={{ marginBottom: "24px" }}>📊 TikTok Analytics</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "16px" }}>
              {[
                { title: "Views This Week", value: "124K", change: "+22%", color: "#ff0050" },
                { title: "New Followers", value: "3,400", change: "+15%", color: "#00f2ea" },
                { title: "Profile Visits", value: "18,200", change: "+9%", color: "#f59e0b" },
                { title: "Total Likes", value: "87K", change: "+31%", color: "#a78bfa" },
              ].map((item, i) => (
                <div key={i} style={S.statCard}>
                  <div style={{ color: "#9ca3af", fontSize: "13px", marginBottom: "8px" }}>{item.title}</div>
                  <div style={{ fontSize: "32px", fontWeight: "800", color: item.color }}>{item.value}</div>
                  <div style={{ color: "#22c55e", fontSize: "13px", marginTop: "4px" }}>↑ {item.change} this week</div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

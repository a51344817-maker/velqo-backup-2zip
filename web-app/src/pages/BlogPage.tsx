import { useLocation } from "wouter";
import logoImg from "../assets/velqo-logo.png";

const articles = [
  {
    id: 1,
    tag: "WhatsApp Automation",
    tagColor: "#25D366",
    title: "WhatsApp দিয়ে আপনার ব্যবসার বিক্রি ১০ গুণ বাড়ান",
    excerpt: "AI-powered WhatsApp automation ব্যবহার করে কিভাবে আপনার customer engagement বাড়াবেন এবং sales funnel অটোমেট করবেন — সম্পূর্ণ গাইড।",
    author: "Rasul Ahmed",
    date: "মে ২৮, ২০২৬",
    readTime: "৫ মিনিট",
    emoji: "💬",
    bg: "linear-gradient(135deg,rgba(37,211,102,0.15),rgba(37,211,102,0.05))",
    border: "rgba(37,211,102,0.25)",
  },
  {
    id: 2,
    tag: "Facebook Marketing",
    tagColor: "#1877F2",
    title: "Facebook Auto-Reply দিয়ে ২৪/৭ Customer Support দিন",
    excerpt: "ঘুমের মধ্যেও আপনার Facebook page customer-দের reply দেবে। কিভাবে keyword-based automation সেটআপ করবেন — step by step।",
    author: "Nusrat Jahan",
    date: "মে ২২, ২০২৬",
    readTime: "৪ মিনিট",
    emoji: "📘",
    bg: "linear-gradient(135deg,rgba(24,119,242,0.15),rgba(24,119,242,0.05))",
    border: "rgba(24,119,242,0.25)",
  },
  {
    id: 3,
    tag: "AI Banner Design",
    tagColor: "#a78bfa",
    title: "AI Banner Designer দিয়ে প্রফেশনাল পোস্ট ডিজাইন করুন ৩০ সেকেন্ডে",
    excerpt: "গ্রাফিক ডিজাইনার ছাড়াই আকর্ষণীয় promotional banner তৈরি করুন। Velqo AI Banner Designer-এর সম্পূর্ণ ফিচার রিভিউ।",
    author: "Sharif Hossain",
    date: "মে ১৫, ২০২৬",
    readTime: "৬ মিনিট",
    emoji: "🎨",
    bg: "linear-gradient(135deg,rgba(167,139,250,0.15),rgba(167,139,250,0.05))",
    border: "rgba(167,139,250,0.25)",
  },
  {
    id: 4,
    tag: "Order Management",
    tagColor: "#22d3ee",
    title: "COD অর্ডার ট্র্যাকিং এখন সম্পূর্ণ অটোমেটিক — কিভাবে?",
    excerpt: "Cash on Delivery অর্ডার ম্যানেজমেন্টে আর কোনো ঝামেলা নেই। Velqo Orders Dashboard দিয়ে delivery status, returns সব এক জায়গায়।",
    author: "Karim Hossain",
    date: "মে ১০, ২০২৬",
    readTime: "৫ মিনিট",
    emoji: "📦",
    bg: "linear-gradient(135deg,rgba(34,211,238,0.15),rgba(34,211,238,0.05))",
    border: "rgba(34,211,238,0.25)",
  },
  {
    id: 5,
    tag: "AI Chatbot",
    tagColor: "#f59e0b",
    title: "AI Chatbot সেটআপ করুন ৫ মিনিটে — কোনো কোডিং দরকার নেই",
    excerpt: "আপনার website বা Facebook page-এ AI chatbot যোগ করুন যা সাধারণ প্রশ্নের উত্তর দেবে, product recommend করবে এবং lead collect করবে।",
    author: "Tahmina Begum",
    date: "মে ৫, ২০২৬",
    readTime: "৭ মিনিট",
    emoji: "🤖",
    bg: "linear-gradient(135deg,rgba(245,158,11,0.15),rgba(245,158,11,0.05))",
    border: "rgba(245,158,11,0.25)",
  },
  {
    id: 6,
    tag: "Instagram Growth",
    tagColor: "#e1306c",
    title: "Instagram Automation দিয়ে ফলোয়ার বাড়ান এবং বিক্রি করুন",
    excerpt: "Story reply, DM automation, comment management — Instagram-এ আপনার brand presence শক্তিশালী করতে Velqo AI কিভাবে ব্যবহার করবেন।",
    author: "Sabbir Rahman",
    date: "এপ্রিল ২৮, ২০২৬",
    readTime: "৫ মিনিট",
    emoji: "📸",
    bg: "linear-gradient(135deg,rgba(225,48,108,0.15),rgba(225,48,108,0.05))",
    border: "rgba(225,48,108,0.25)",
  },
];

export default function BlogPage() {
  const [, navigate] = useLocation();

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(150deg,#07030f 0%,#0f0622 45%,#080d1a 100%)", color: "white", fontFamily: "'Segoe UI',system-ui,sans-serif" }}>
      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(7,3,15,0.85)", backdropFilter: "blur(18px)", borderBottom: "1px solid rgba(139,92,246,0.12)", padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <img src={logoImg} alt="Velqo" style={{ height: 36, width: 36, borderRadius: 8, objectFit: "cover" }} />
          <span style={{ color: "white", fontWeight: 800, fontSize: 18 }}>
            Velqo <span style={{ background: "linear-gradient(90deg,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI 2.0</span>
          </span>
        </button>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={() => navigate("/")} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 18px", color: "#94a3b8", cursor: "pointer", fontSize: 13, fontWeight: 600 }}
            onMouseEnter={e => (e.currentTarget.style.color = "white")} onMouseLeave={e => (e.currentTarget.style.color = "#94a3b8")}>
            ← হোমে ফিরুন
          </button>
          <button onClick={() => navigate("/register")} style={{ background: "linear-gradient(90deg,#6d28d9,#8b5cf6)", border: "none", borderRadius: 8, padding: "8px 20px", color: "white", cursor: "pointer", fontSize: 13, fontWeight: 700 }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")} onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Header */}
      <div style={{ textAlign: "center", padding: "64px 32px 48px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(139,92,246,0.12)", border: "1px solid rgba(167,139,250,0.28)", borderRadius: "999px", padding: "6px 20px", fontSize: 11, letterSpacing: "2.5px", color: "#c4b5fd", textTransform: "uppercase", marginBottom: 22 }}>
          📝 Velqo Blog
        </div>
        <h1 style={{ fontSize: "clamp(28px,5vw,52px)", fontWeight: 800, margin: "0 0 14px", lineHeight: 1.12, letterSpacing: "-1px" }}>
          Tips, Guides &amp; <span style={{ background: "linear-gradient(90deg,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Insights</span>
        </h1>
        <p style={{ color: "#64748b", fontSize: 15, maxWidth: 420, margin: "0 auto", lineHeight: 1.7 }}>
          বাংলাদেশের e-commerce ব্যবসায়ীদের জন্য AI automation টিপস ও গাইড।
        </p>
      </div>

      {/* Articles Grid */}
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 16px 80px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
        {articles.map(article => (
          <div key={article.id}
            style={{ background: article.bg, border: `1px solid ${article.border}`, borderRadius: 20, padding: "24px 22px", cursor: "pointer", transition: "transform .2s,box-shadow .2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 48px rgba(0,0,0,.5)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
          >
            {/* Emoji */}
            <div style={{ fontSize: 36, marginBottom: 14 }}>{article.emoji}</div>

            {/* Tag */}
            <div style={{ display: "inline-block", background: `${article.tagColor}18`, border: `1px solid ${article.tagColor}44`, borderRadius: 999, padding: "3px 12px", fontSize: 11, fontWeight: 700, color: article.tagColor, marginBottom: 12, letterSpacing: "0.5px" }}>
              {article.tag}
            </div>

            {/* Title */}
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "white", margin: "0 0 10px", lineHeight: 1.45 }}>{article.title}</h2>

            {/* Excerpt */}
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7, margin: "0 0 18px" }}>{article.excerpt}</p>

            {/* Footer */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8" }}>{article.author}</div>
                <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{article.date}</div>
              </div>
              <div style={{ fontSize: 11, color: "#475569", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 999, padding: "4px 10px" }}>
                ⏱ {article.readTime}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

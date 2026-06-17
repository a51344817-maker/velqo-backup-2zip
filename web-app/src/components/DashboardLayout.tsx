import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import logoImg from "../assets/velqo-logo.png";
import FloatingChatbot from "./FloatingChatbot";
import { ROBOT_AVATARS, getAvatarIndex } from "../constants/avatars";
import { useAuth } from "../contexts/AuthContext";

const navItems: { label: string; href: string; icon?: string; iconUrl?: string; iconSvg?: string }[] = [
  { label: "Home",             href: "/",        iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="homeGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6c63ff"/><stop offset="100%" stop-color="#00d2ff"/></linearGradient></defs><path d="M3 12L12 3L21 12V21H15V15H9V21H3V12Z" fill="url(#homeGrad)" stroke="url(#homeGrad)" stroke-width="1.5" stroke-linejoin="round"/><rect x="10" y="15" width="4" height="6" rx="1" fill="#0a0a1e"/></svg>` },
  { label: "WhatsApp",        href: "/whatsapp", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" },
  { label: "Facebook",        href: "/facebook", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" },
  { label: "Instagram",       href: "/instagram",iconUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" },
  { label: "AI Chatbot",      href: "/chatbot",  icon: "🤖" },
  { label: "TikTok",          href: "/tiktok",   iconUrl: "https://cdn-icons-png.flaticon.com/512/3046/3046121.png" },
  { label: "YouTube",         href: "/youtube",  iconUrl: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" },
  { label: "Telegram",        href: "/telegram", iconUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" },
  { label: "Email Marketing", href: "/email",    iconUrl: "https://cdn-icons-png.flaticon.com/512/561/561127.png" },
  { label: "AI Content Writer",href: "/content", iconUrl: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png" },
  { label: "AI Voice Generator",href: "/voice",  iconUrl: "https://cdn-icons-png.flaticon.com/512/4384/4384274.png" },
  { label: "Banner Designer", href: "/banner",   iconUrl: "https://cdn-icons-png.flaticon.com/512/1048/1048953.png" },
  { label: "Orders",          href: "/orders",   iconUrl: "https://cdn-icons-png.flaticon.com/512/2331/2331717.png" },
  { label: "Products & Stock",href: "/products", iconUrl: "https://cdn-icons-png.flaticon.com/512/2406/2406517.png" },
  { label: "AI Lead Generator",href: "/lead",    iconUrl: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" },
  { label: "Invoice & Billing",href: "/invoice", iconUrl: "https://cdn-icons-png.flaticon.com/512/2489/2489756.png" },
  { label: "AI Digital Auditor",href: "/auditor",iconUrl: "https://cdn-icons-png.flaticon.com/512/2534/2534230.png" },
  { label: "Product Recommend",    href: "/product-recommendation", iconUrl: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png" },
  { label: "Workflow Automation",  href: "/workflow",               iconUrl: "https://cdn-icons-png.flaticon.com/512/785/785116.png" },
  { label: "Auto Reply Rules",     href: "/rules",                  iconUrl: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png" },
  { label: "মেসেজ লগস",           href: "/message-logs",           iconSvg: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="logGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs><rect x="2" y="3" width="20" height="18" rx="3" fill="url(#logGrad)" opacity="0.9"/><line x1="6" y1="8" x2="18" y2="8" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="6" y1="12" x2="14" y2="12" stroke="white" stroke-width="1.5" stroke-linecap="round"/><line x1="6" y1="16" x2="11" y2="16" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>` },
  { label: "Settings",             href: "/settings",               iconUrl: "https://cdn-icons-png.flaticon.com/512/3524/3524659.png" },
  { label: "Contact Us",           href: "/contact",                icon: "📬" },
];

const businessSuiteItems: { label: string; href: string; icon: string }[] = [
  { label: "Team Management", href: "/business-suite", icon: "👥" },
  { label: "Task Manager",    href: "/business-suite", icon: "✅" },
  { label: "Team Chat",       href: "/business-suite", icon: "💬" },
  { label: "HR & Attendance", href: "/business-suite", icon: "🌴" },
  { label: "Expenses",        href: "/business-suite", icon: "💰" },
  { label: "Documents",       href: "/business-suite", icon: "📄" },
  { label: "AI Assistant",    href: "/business-suite", icon: "🤖" },
];

// ─── Theme Picker ────────────────────────────────────────────────────────────
type AccentKey = "purple" | "blue" | "teal" | "rose" | "orange";

const ACCENTS: { key: AccentKey; label: string; hex: string }[] = [
  { key: "purple", label: "পার্পেল",  hex: "#8b5cf6" },
  { key: "blue",   label: "নীল",      hex: "#3b82f6" },
  { key: "teal",   label: "টিল",      hex: "#14b8a6" },
  { key: "rose",   label: "রোজ",      hex: "#f43f5e" },
  { key: "orange", label: "অরেঞ্জ",   hex: "#f97316" },
];

function applyAccent(key: AccentKey) {
  if (key === "purple") {
    document.documentElement.removeAttribute("data-accent");
  } else {
    document.documentElement.setAttribute("data-accent", key);
  }
  localStorage.setItem("velqo-accent", key);
}

function ThemePicker() {
  const saved = (localStorage.getItem("velqo-accent") ?? "purple") as AccentKey;
  const [active, setActive] = useState<AccentKey>(saved);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => { applyAccent(saved); }, []); // eslint-disable-line

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  function pick(key: AccentKey) {
    setActive(key);
    applyAccent(key);
    setOpen(false);
  }

  const current = ACCENTS.find(a => a.key === active)!;

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(o => !o)}
        title="থিম পরিবর্তন করুন"
        style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "0 10px", height: 38, borderRadius: 20,
          background: open ? "rgba(var(--p),0.15)" : "rgba(var(--p),0.07)",
          border: `1px solid rgba(var(--p),${open ? "0.5" : "0.2"})`,
          cursor: "pointer", transition: "all 0.2s",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(var(--p),0.13)"; }}
        onMouseLeave={e => { if (!open) (e.currentTarget as HTMLElement).style.background = "rgba(var(--p),0.07)"; }}
      >
        <span style={{
          width: 14, height: 14, borderRadius: "50%",
          background: current.hex,
          boxShadow: `0 0 8px ${current.hex}`,
          display: "inline-block", flexShrink: 0,
        }} />
        <span style={{ fontSize: 12, color: "var(--p3)", fontWeight: 500 }}>থিম</span>
      </button>

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 8px)", right: 0,
          background: "#0d0d1a", border: "1px solid rgba(var(--p),0.3)",
          borderRadius: 14, padding: "12px 14px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          zIndex: 300, minWidth: 180,
          animation: "searchFadeIn 0.15s ease",
        }}>
          <div style={{ fontSize: 10, color: "#4a4a7a", fontWeight: 700, letterSpacing: "0.08em", marginBottom: 10, textTransform: "uppercase" }}>
            অ্যাকসেন্ট কালার
          </div>
          {ACCENTS.map(a => (
            <button
              key={a.key}
              onClick={() => pick(a.key)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                width: "100%", padding: "7px 8px", borderRadius: 8,
                background: active === a.key ? "rgba(var(--p),0.1)" : "transparent",
                border: active === a.key ? "1px solid rgba(var(--p),0.3)" : "1px solid transparent",
                cursor: "pointer", transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (active !== a.key) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={e => { if (active !== a.key) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <span style={{
                width: 18, height: 18, borderRadius: "50%", flexShrink: 0,
                background: a.hex, boxShadow: `0 0 8px ${a.hex}80`,
                border: active === a.key ? `2px solid ${a.hex}` : "2px solid transparent",
              }} />
              <span style={{ fontSize: 13, color: active === a.key ? "var(--p3)" : "#7a7aaa", fontWeight: active === a.key ? 600 : 400 }}>
                {a.label}
              </span>
              {active === a.key && <span style={{ marginLeft: "auto", color: "var(--p3)", fontSize: 12 }}>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Global Search ───────────────────────────────────────────────────────────
type SearchItem = {
  id: number; category: string; categoryColor: string;
  icon: string; label: string; sublabel: string; href: string;
};

const SEARCH_INDEX: SearchItem[] = [
  { id: 1,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "💬", label: "WhatsApp Automation",  sublabel: "অটো-রিপ্লাই, কীওয়ার্ড, টেমপ্লেট",    href: "/whatsapp" },
  { id: 2,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "📘", label: "Facebook Marketing",   sublabel: "পোস্ট শিডিউল, বুস্ট, কমেন্ট",        href: "/facebook" },
  { id: 3,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "📸", label: "Instagram Growth",     sublabel: "রিলস, স্টোরি, হ্যাশট্যাগ",           href: "/instagram" },
  { id: 4,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "🤖", label: "AI Chatbot",           sublabel: "স্বয়ংক্রিয় উত্তর, ট্রেনিং",         href: "/chatbot" },
  { id: 5,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "🎵", label: "TikTok Automation",    sublabel: "ভিডিও শিডিউল, কমেন্ট রিপ্লাই",       href: "/tiktok" },
  { id: 6,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "▶️", label: "YouTube Automation",   sublabel: "ভিডিও ম্যানেজমেন্ট, সাবস্ক্রাইবার",  href: "/youtube" },
  { id: 20, category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "📧", label: "Email Marketing",       sublabel: "ক্যাম্পেইন, সাবস্ক্রাইবার, অটো সিকোয়েন্স", href: "/email" },
  { id: 21, category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "✍️", label: "AI Content Writer",     sublabel: "ব্লগ, ক্যাপশন, অ্যাড কপি",            href: "/content" },
  { id: 7,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "🎨", label: "Banner Designer",      sublabel: "AI ব্যানার, টেমপ্লেট, ব্র্যান্ড",    href: "/banner" },
  { id: 8,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "📦", label: "Orders",               sublabel: "অর্ডার ট্র্যাকিং, স্ট্যাটাস",         href: "/orders" },
  { id: 9,  category: "ড্যাশবোর্ড", categoryColor: "var(--p1)", icon: "🔍", label: "AI Auditor",           sublabel: "পারফরম্যান্স বিশ্লেষণ, রিপোর্ট",     href: "/auditor" },
  { id: 10, category: "মেসেজ",      categoryColor: "#25d366",   icon: "💬", label: "Rafiq: অর্ডার কোথায়?",sublabel: "WhatsApp · ২ মিনিট আগে",              href: "/whatsapp" },
  { id: 11, category: "মেসেজ",      categoryColor: "#25d366",   icon: "💬", label: "Mona: দাম কত?",        sublabel: "WhatsApp · ৫ মিনিট আগে",              href: "/whatsapp" },
  { id: 12, category: "মেসেজ",      categoryColor: "#1877f2",   icon: "📘", label: "Karim: ডেলিভারি কবে?",sublabel: "Facebook · ১০ মিনিট আগে",             href: "/facebook" },
  { id: 13, category: "মেসেজ",      categoryColor: "#e1306c",   icon: "📸", label: "Riya: নতুন কালেকশন?",  sublabel: "Instagram · ১৫ মিনিট আগে",            href: "/instagram" },
  { id: 14, category: "অর্ডার",     categoryColor: "#f59e0b",   icon: "📦", label: "#ORD-1042 — Rashida Begum", sublabel: "৳ ১,২৫০ · পেন্ডিং",             href: "/orders" },
  { id: 15, category: "অর্ডার",     categoryColor: "#f59e0b",   icon: "📦", label: "#ORD-1041 — Hasan Ali",     sublabel: "৳ ৮৫০ · শিপড",                  href: "/orders" },
  { id: 16, category: "অর্ডার",     categoryColor: "#f59e0b",   icon: "📦", label: "#ORD-1040 — Sumi Akter",    sublabel: "৳ ২,১০০ · ডেলিভার্ড",           href: "/orders" },
  { id: 17, category: "সেটিংস",    categoryColor: "#6b7280",   icon: "⚙️", label: "অ্যাকাউন্ট সেটিংস",    sublabel: "প্রোফাইল, পাসওয়ার্ড",               href: "/" },
  { id: 18, category: "সেটিংস",    categoryColor: "#6b7280",   icon: "💳", label: "সাবস্ক্রিপশন",          sublabel: "Pro Plan, বিলিং",                      href: "/" },
  { id: 19, category: "সেটিংস",    categoryColor: "#6b7280",   icon: "🔗", label: "ইন্টিগ্রেশন",           sublabel: "API কানেকশন, Webhook",                 href: "/" },
];

function GlobalSearch() {
  const [open, setOpen]       = useState(false);
  const [query, setQuery]     = useState("");
  const [focused, setFocused] = useState(-1);
  const wrapRef  = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [, navigate] = useLocation();

  const results = query.trim().length === 0
    ? []
    : SEARCH_INDEX.filter(item =>
        item.label.toLowerCase().includes(query.toLowerCase()) ||
        item.sublabel.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8);

  const grouped = results.reduce<Record<string, SearchItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const openSearch = useCallback(() => { setOpen(true); setTimeout(() => inputRef.current?.focus(), 50); }, []);
  const close = useCallback(() => { setOpen(false); setQuery(""); setFocused(-1); }, []);

  useEffect(() => {
    function onDown(e: MouseEvent) { if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close(); }
    if (open) document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open, close]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") { close(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setFocused(f => Math.min(f + 1, results.length - 1)); }
    if (e.key === "ArrowUp")   { e.preventDefault(); setFocused(f => Math.max(f - 1, 0)); }
    if (e.key === "Enter" && focused >= 0 && results[focused]) { navigate(results[focused].href); close(); }
  }

  function go(href: string) { navigate(href); close(); }

  return (
    <div ref={wrapRef} style={{ position: "relative" }}>
      {!open && (
        <button onClick={openSearch} title="সার্চ করুন"
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "0 14px", height: 38, borderRadius: 20,
            background: "rgba(var(--p),0.07)", border: "1px solid rgba(var(--p),0.2)",
            color: "#5a5a8a", fontSize: 13, cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(var(--p),0.13)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(var(--p),0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--p3)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(var(--p),0.07)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(var(--p),0.2)"; (e.currentTarget as HTMLElement).style.color = "#5a5a8a"; }}
        >
          <span style={{ fontSize: 15 }}>🔎</span>
          <span>সার্চ করুন...</span>
          <span style={{ background: "rgba(var(--p),0.15)", border: "1px solid rgba(var(--p),0.3)", color: "var(--p2)", borderRadius: 5, padding: "1px 5px", fontSize: 10, fontWeight: 600 }}>⌘K</span>
        </button>
      )}

      {open && (
        <div style={{ position: "relative", width: 340 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "0 14px", height: 38,
            borderRadius: results.length > 0 ? "18px 18px 0 0" : 20,
            background: "rgba(13,13,26,1)",
            border: "1px solid rgba(var(--p),0.5)",
            boxShadow: "0 0 20px rgba(var(--p),0.12)",
          }}>
            <span style={{ fontSize: 15, flexShrink: 0 }}>🔎</span>
            <input ref={inputRef} value={query}
              onChange={e => { setQuery(e.target.value); setFocused(-1); }}
              onKeyDown={handleKeyDown}
              placeholder="ড্যাশবোর্ড, মেসেজ, অর্ডার খুঁজুন..."
              style={{ flex: 1, background: "none", border: "none", outline: "none", color: "white", fontSize: 13, fontFamily: "inherit" }}
            />
            <button onClick={close} style={{ background: "none", border: "none", color: "#5a5a8a", cursor: "pointer", fontSize: 16, lineHeight: 1, padding: 0 }}>✕</button>
          </div>

          {results.length > 0 && (
            <div style={{
              position: "absolute", top: "100%", left: 0, right: 0,
              background: "#0d0d1a",
              border: "1px solid rgba(var(--p),0.5)", borderTop: "1px solid rgba(var(--p),0.15)",
              borderRadius: "0 0 16px 16px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
              zIndex: 300, overflow: "hidden", animation: "searchFadeIn 0.15s ease",
            }}>
              {Object.entries(grouped).map(([cat, items]) => {
                const catColor = items[0].categoryColor;
                return (
                  <div key={cat}>
                    <div style={{ padding: "8px 14px 4px", fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: catColor, textTransform: "uppercase", borderTop: "1px solid rgba(var(--p),0.06)" }}>
                      {cat}
                    </div>
                    {items.map(item => {
                      const flatIdx = results.indexOf(item);
                      const isFocused = flatIdx === focused;
                      return (
                        <div key={item.id}
                          onClick={() => go(item.href)}
                          style={{
                            display: "flex", alignItems: "center", gap: 10,
                            padding: "9px 14px", cursor: "pointer",
                            background: isFocused ? "rgba(var(--p),0.12)" : "transparent",
                            transition: "background 0.12s",
                          }}
                          onMouseEnter={() => setFocused(flatIdx)}
                        >
                          <div style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0, background: "rgba(var(--p),0.1)", border: "1px solid rgba(var(--p),0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>
                            {item.icon}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, color: isFocused ? "#e9d5ff" : "var(--p3)", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</div>
                            <div style={{ fontSize: 11, color: "#4a4a7a", marginTop: 1 }}>{item.sublabel}</div>
                          </div>
                          {isFocused && <span style={{ fontSize: 10, color: "var(--p2)", flexShrink: 0 }}>Enter ↵</span>}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
              <div style={{ padding: "8px 14px", borderTop: "1px solid rgba(var(--p),0.08)", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 10, color: "#3d3d6b" }}>↑↓ নেভিগেট</span>
                <span style={{ fontSize: 10, color: "#3d3d6b" }}>Enter সিলেক্ট</span>
                <span style={{ fontSize: 10, color: "#3d3d6b" }}>Esc বন্ধ করুন</span>
              </div>
            </div>
          )}

          {query.trim().length > 0 && results.length === 0 && (
            <div style={{
              position: "absolute", top: "100%", left: 0, right: 0,
              background: "#0d0d1a",
              border: "1px solid rgba(var(--p),0.4)", borderTop: "none",
              borderRadius: "0 0 16px 16px",
              padding: "20px 14px", textAlign: "center",
              color: "#4a4a7a", fontSize: 13,
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)", zIndex: 300,
            }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>🔍</div>
              <div>"{query}" এর জন্য কোনো ফলাফল নেই</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Notifications ───────────────────────────────────────────────────────────
type Notification = { id: number; platform: string; icon: string; color: string; message: string; time: string; read: boolean; };

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 1, platform: "WhatsApp",  icon: "💬", color: "#25d366", message: "নতুন ৩টি কাস্টমার মেসেজ এসেছে",          time: "২ মিনিট আগে",  read: false },
  { id: 2, platform: "Facebook",  icon: "📘", color: "#1877f2", message: "আপনার পোস্টে ১২টি নতুন কমেন্ট",          time: "৫ মিনিট আগে",  read: false },
  { id: 3, platform: "Orders",    icon: "📦", color: "#f59e0b", message: "নতুন ৫টি অর্ডার পেন্ডিং আছে",             time: "১০ মিনিট আগে", read: false },
  { id: 4, platform: "Instagram", icon: "📸", color: "#e1306c", message: "আপনার রিলসে ৮৪০ নতুন ভিউ",               time: "১৫ মিনিট আগে", read: false },
  { id: 5, platform: "YouTube",   icon: "▶️", color: "#ef4444", message: "নতুন ভিডিওতে ২৩টি কমেন্ট এসেছে",        time: "৩০ মিনিট আগে", read: false },
  { id: 6, platform: "TikTok",    icon: "🎵", color: "#00f2ea", message: "আপনার ভিডিও ভাইরাল হচ্ছে — ১.২K শেয়ার", time: "১ ঘণ্টা আগে",  read: false },
  { id: 7, platform: "AI Chatbot",icon: "🤖", color: "#8b5cf6", message: "চ্যাটবট ৪৭টি প্রশ্নের উত্তর দিয়েছে",    time: "২ ঘণ্টা আগে",  read: true  },
  { id: 8, platform: "WhatsApp",  icon: "💬", color: "#25d366", message: "অটো-রিপ্লাই ১০০% সফলভাবে কাজ করছে",     time: "৩ ঘণ্টা আগে",  read: true  },
];

function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const panelRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) { if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false); }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: number) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  return (
    <div ref={panelRef} style={{ position: "relative" }}>
      <button onClick={() => setOpen(o => !o)} title="নোটিফিকেশন"
        style={{
          position: "relative", width: 38, height: 38, borderRadius: "50%",
          background: open ? "rgba(var(--p),0.2)" : "rgba(var(--p),0.08)",
          border: `1px solid rgba(var(--p),${open ? "0.5" : "0.2"})`,
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s", fontSize: 17,
        }}>
        🔔
        {unreadCount > 0 && (
          <span style={{
            position: "absolute", top: -4, right: -4,
            background: "linear-gradient(135deg, #ef4444, #dc2626)",
            color: "white", borderRadius: "50%", width: 18, height: 18,
            fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
            border: "2px solid #0a0a0f", boxShadow: "0 0 8px rgba(239,68,68,0.6)",
          }}>
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 10px)", right: 0,
          width: 360, background: "#0d0d1a",
          border: "1px solid rgba(var(--p),0.25)", borderRadius: 16,
          boxShadow: "0 24px 60px rgba(0,0,0,0.6)", zIndex: 200, overflow: "hidden",
          animation: "notifFadeIn 0.18s ease",
        }}>
          <div style={{
            padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between",
            borderBottom: "1px solid rgba(var(--p),0.12)",
            background: "linear-gradient(90deg, rgba(var(--p),0.1) 0%, transparent 100%)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "white" }}>নোটিফিকেশন</span>
              {unreadCount > 0 && (
                <span style={{ background: "rgba(var(--p),0.2)", border: "1px solid rgba(var(--p),0.4)", color: "var(--p3)", borderRadius: 20, padding: "1px 8px", fontSize: 11, fontWeight: 600 }}>
                  {unreadCount} নতুন
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button onClick={markAllRead}
                style={{ background: "none", border: "none", color: "var(--p3)", fontSize: 11, cursor: "pointer", fontWeight: 500, padding: "2px 6px", borderRadius: 6 }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(var(--p),0.1)")}
                onMouseLeave={e => (e.currentTarget.style.background = "none")}>
                সব পড়া হয়েছে ✓
              </button>
            )}
          </div>

          <div style={{ maxHeight: 380, overflowY: "auto" }}>
            {notifications.map((n, i) => (
              <div key={n.id} onClick={() => markRead(n.id)}
                style={{
                  display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "12px 16px", cursor: "pointer",
                  background: n.read ? "transparent" : "rgba(var(--p),0.04)",
                  borderBottom: i < notifications.length - 1 ? "1px solid rgba(var(--p),0.06)" : "none",
                  transition: "background 0.15s", position: "relative",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = n.read ? "rgba(255,255,255,0.02)" : "rgba(var(--p),0.08)")}
                onMouseLeave={e => (e.currentTarget.style.background = n.read ? "transparent" : "rgba(var(--p),0.04)")}
              >
                {!n.read && <div style={{ position: "absolute", left: 5, top: "50%", transform: "translateY(-50%)", width: 5, height: 5, borderRadius: "50%", background: "var(--p1)", boxShadow: "0 0 6px var(--p1)" }} />}
                <div style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0, background: `${n.color}18`, border: `1px solid ${n.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                  {n.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: n.color }}>{n.platform}</span>
                    <span style={{ fontSize: 10, color: "#3d3d6b" }}>{n.time}</span>
                  </div>
                  <div style={{ fontSize: 12, color: n.read ? "#5a5a8a" : "var(--p3)", lineHeight: 1.4, fontWeight: n.read ? 400 : 500 }}>
                    {n.message}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(var(--p),0.1)", textAlign: "center" }}>
            <button style={{ background: "none", border: "none", color: "#6060a0", fontSize: 12, cursor: "pointer", fontWeight: 500 }} onClick={() => setOpen(false)}>
              প্যানেল বন্ধ করুন
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Avatar Dropdown ─────────────────────────────────────────────────────────
const MENU_ITEMS = [
  {
    label: "My Profile", href: "/profile",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  },
  {
    label: "Settings", href: "/settings",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  },
  {
    label: "Subscription & Billing", href: "/settings",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  },
  {
    label: "Notifications", href: "/settings",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  },
  {
    label: "Help & Support", href: "/contact",
    icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  },
];

function AvatarDropdown() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const avatarIdx = user?.avatarIndex ?? getAvatarIndex();
  const avatar = ROBOT_AVATARS[avatarIdx] ?? ROBOT_AVATARS[0];

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate("/login");
  };

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(o => !o)}
        title="প্রোফাইল মেনু"
        style={{
          width: 36, height: 36, borderRadius: "50%",
          border: `2px solid ${open ? avatar.color : avatar.color + "99"}`,
          boxShadow: open ? `0 0 14px ${avatar.color}aa` : `0 0 8px ${avatar.color}55`,
          overflow: "hidden", flexShrink: 0, cursor: "pointer", padding: 0, background: "none",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s",
        }}
        dangerouslySetInnerHTML={{ __html: avatar.svg }}
      />

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 10px)", right: 0,
          width: 240, background: "#0d0d1c",
          border: "1px solid rgba(139,92,246,0.25)", borderRadius: 16,
          boxShadow: "0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(139,92,246,0.08)",
          zIndex: 300, overflow: "hidden",
          animation: "searchFadeIn 0.18s ease",
        }}>
          {/* User info header */}
          <div style={{
            padding: "14px 16px", display: "flex", alignItems: "center", gap: 12,
            borderBottom: "1px solid rgba(139,92,246,0.12)",
            background: "linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(6,182,212,0.05) 100%)",
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
              border: `2px solid ${avatar.color}`,
              boxShadow: `0 0 12px ${avatar.color}66`,
              overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center",
            }} dangerouslySetInnerHTML={{ __html: avatar.svg }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {user?.name ?? "ব্যবহারকারী"}
              </div>
              <div style={{ fontSize: 11, color: "#6060a0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginTop: 1 }}>
                {user?.email ?? ""}
              </div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: 4, background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 20, padding: "1px 8px" }}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="#a78bfa"><circle cx="12" cy="12" r="10"/></svg>
                <span style={{ fontSize: 10, color: "#a78bfa", fontWeight: 600 }}>Pro Plan</span>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div style={{ padding: "6px 0" }}>
            {MENU_ITEMS.map(item => (
              <button key={item.label}
                onClick={() => { setOpen(false); navigate(item.href); }}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  width: "100%", padding: "9px 16px",
                  background: "transparent", border: "none",
                  color: "#9090c0", fontSize: 13, cursor: "pointer",
                  textAlign: "left", transition: "all 0.15s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(139,92,246,0.1)";
                  (e.currentTarget as HTMLElement).style.color = "#e9d5ff";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.color = "#9090c0";
                }}
              >
                <span style={{ color: "inherit", display: "flex", alignItems: "center", flexShrink: 0 }}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Divider + Logout */}
          <div style={{ borderTop: "1px solid rgba(139,92,246,0.1)", padding: "6px 0 8px" }}>
            <button
              onClick={handleLogout}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                width: "100%", padding: "9px 16px",
                background: "transparent", border: "none",
                color: "#ef4444", fontSize: 13, cursor: "pointer",
                textAlign: "left", transition: "all 0.15s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.1)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Layout ──────────────────────────────────────────────────────────────────
export default function DashboardLayout({ title, children }: { title: string; children: React.ReactNode }) {
  const [location, navigate] = useLocation();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0a0a0f" }}>
      <style>{`
        @keyframes searchFadeIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes notifFadeIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* Sidebar */}
      <aside style={{
        width: 200,
        background: "linear-gradient(180deg, #0d0d1a 0%, #0a0a0f 100%)",
        borderRight: "1px solid rgba(var(--p),0.15)",
        display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, height: "100vh", zIndex: 50, overflowY: "auto"
      }}>
        <div style={{ padding: "14px 12px", borderBottom: "1px solid rgba(var(--p),0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={logoImg} alt="Velqo AI 2.0" style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(var(--p),0.5)" }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 13, color: "white" }}>Velqo AI 2.0</div>
              <div style={{ fontSize: 9, color: "#6060a0" }}>Dashboard</div>
            </div>
          </div>
        </div>

        <nav style={{ padding: "8px 6px", flex: 1 }}>
          {navItems.map(item => {
            const active = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <button key={item.href} onClick={() => navigate(item.href)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  width: "100%", textAlign: "left",
                  padding: "7px 10px", borderRadius: 8, marginBottom: 1,
                  background: active ? "rgba(var(--p),0.15)" : "transparent",
                  border: active ? "1px solid rgba(var(--p),0.3)" : "1px solid transparent",
                  color: active ? "var(--p3)" : "#6060a0",
                  fontWeight: active ? 600 : 400, fontSize: 13, cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: active ? "0 0 12px rgba(var(--p),0.1)" : "none"
                }}
                onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = "rgba(var(--p),0.07)"; (e.currentTarget as HTMLElement).style.color = "#8b8bc0"; } }}
                onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#6060a0"; } }}
              >
                {item.iconSvg ? (
                  <span style={{ width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }} dangerouslySetInnerHTML={{ __html: item.iconSvg }} />
                ) : item.iconUrl ? (
                  <img src={item.iconUrl} alt={item.label} width={20} height={20}
                    style={{ objectFit: "contain", flexShrink: 0, borderRadius: 3 }} />
                ) : (
                  <span style={{ width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>{item.icon}</span>
                )}
                <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>
              </button>
            );
          })}

          {/* ── Business Suite Section ── */}
          <div style={{ margin: "10px 4px 4px", padding: "6px 8px", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ flex: 1, height: 1, background: "rgba(129,140,248,0.15)" }}/>
            <span style={{ fontSize: 9, fontWeight: 800, color: "#4a4880", letterSpacing: ".08em", whiteSpace: "nowrap" }}>🏢 BUSINESS SUITE</span>
            <div style={{ flex: 1, height: 1, background: "rgba(129,140,248,0.15)" }}/>
          </div>
          {businessSuiteItems.map(item => {
            const active = location === item.href;
            return (
              <button key={item.label} onClick={() => navigate(item.href)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  width: "100%", textAlign: "left",
                  padding: "6px 10px", borderRadius: 8, marginBottom: 1,
                  background: active ? "rgba(129,140,248,0.15)" : "transparent",
                  border: active ? "1px solid rgba(129,140,248,0.3)" : "1px solid transparent",
                  color: active ? "#a5b4fc" : "#4a4880",
                  fontWeight: active ? 600 : 400, fontSize: 12, cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = "rgba(129,140,248,0.07)"; (e.currentTarget as HTMLElement).style.color = "#818cf8"; } }}
                onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#4a4880"; } }}
              >
                <span style={{ width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>{item.icon}</span>
                <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div style={{ padding: "12px", borderTop: "1px solid rgba(var(--p),0.1)" }}>
          <div style={{
            background: "linear-gradient(135deg, rgba(var(--p),0.15) 0%, rgba(var(--p),0.08) 100%)",
            border: "1px solid rgba(var(--p),0.25)", borderRadius: 10, padding: "10px"
          }}>
            <div style={{ fontSize: 10, color: "var(--p3)", fontWeight: 600, marginBottom: 3 }}>Pro Plan Active</div>
            <div style={{ fontSize: 10, color: "#6060a0" }}>মেসেজ: 1,247 / 3,000</div>
            <div style={{ marginTop: 6, height: 3, background: "rgba(var(--p),0.15)", borderRadius: 2 }}>
              <div style={{ height: "100%", width: "42%", background: "linear-gradient(90deg, var(--p2), var(--p1))", borderRadius: 2 }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft: 200, flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <header style={{
          padding: "12px 24px", borderBottom: "1px solid rgba(var(--p),0.1)",
          background: "rgba(10,10,15,0.8)", backdropFilter: "blur(12px)",
          position: "sticky", top: 0, zIndex: 40, display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "white" }}>{title}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <GlobalSearch />
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div className="status-dot-green" />
              <span style={{ fontSize: 12, color: "#6060a0" }}>All systems online</span>
            </div>
            <ThemePicker />
            <NotificationPanel />
            <AvatarDropdown />
          </div>
        </header>

        <div style={{ padding: "20px 24px", flex: 1 }}>
          {children}
        </div>
      </main>

      <FloatingChatbot />
    </div>
  );
}

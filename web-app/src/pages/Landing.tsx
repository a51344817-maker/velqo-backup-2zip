import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion, useInView } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import logoImg from "../assets/velqo-logo.png";
import robotImg from "../assets/velqo-robot.jpeg";
import FloatingChatbot from "../components/FloatingChatbot";
import ParticleCanvas from "../components/ParticleCanvas";
import VelqoPricing from "./VelqoPricing";

import QRCodeGenerator from "./QRCodeGenerator";
import PDFTools from "./PDFTools";
import LinkShortener from "./LinkShortener";
import CVBuilder from "./CVBuilder";
import WorkflowAutomation from "./WorkflowAutomation_Ultra";
import BusinessSuite from "./components/BusinessSuite_Ultra";
import CODWorkflow from "./components/CODWorkflow";
import { ROBOT_AVATARS, getAvatarIndex } from "../constants/avatars";

function FadeUp({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.55, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

function AnimatedCard({ children, index, onClick, style }: { children: React.ReactNode; index: number; onClick: () => void; style: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.12 + Math.floor(index / 3) * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

const featureCards = [
  {
    num: "01", title: "WhatsApp Automation", desc: "Auto reply, keyword triggers", path: "/whatsapp",
    bg: "linear-gradient(135deg, #021a0c 0%, #041f0e 100%)",
    border: "rgba(37,211,102,0.4)", glow: "rgba(37,211,102,0.35)",
    glowColor: "#25D366",
    icon: (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
        <defs>
          <filter id="glow2"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="wa-grad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#4ade80"/><stop offset="100%" stopColor="#16a34a"/></radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="rgba(37,211,102,0.06)" stroke="rgba(37,211,102,0.15)" strokeWidth="1"/>
        <g filter="url(#glow2)">
          <circle cx="55" cy="52" r="26" fill="url(#wa-grad)" opacity="0.9"/>
          <path d="M55 29c-12.7 0-23 10.3-23 23 0 4.1 1.1 7.9 3 11.2L31 78l15.3-4c3.1 1.6 6.6 2.5 10.2 2.5 12.7 0 23-10.3 23-23s-10.3-23.5-24.5-23.5z" stroke="#4ade80" strokeWidth="2" fill="none"/>
          <path d="M45 45 c0-2 1.5-3.5 3.5-3.5h1c1 0 2 .7 2.2 1.7l1 4c.2.8-.1 1.7-.8 2.2l-1.8 1.3c1.5 3.2 4.1 5.8 7.3 7.3l1.3-1.8c.5-.7 1.4-1 2.2-.8l4 1c1 .2 1.7 1.2 1.7 2.2v1c0 2-1.5 3.5-3.5 3.5C52.4 64 45 56.6 45 47.5z" fill="white"/>
        </g>
      </svg>
    ),
  },
  {
    num: "02", title: "Facebook Automation", desc: "Auto comment reply, post scheduler", path: "/facebook",
    bg: "linear-gradient(135deg, #020b1f 0%, #031228 100%)",
    border: "rgba(24,119,242,0.4)", glow: "rgba(24,119,242,0.35)",
    glowColor: "#1877F2",
    icon: (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
        <defs>
          <filter id="glow3"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="fb-grad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#3b82f6"/><stop offset="100%" stopColor="#1d4ed8"/></radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="rgba(24,119,242,0.06)" stroke="rgba(24,119,242,0.15)" strokeWidth="1"/>
        <g filter="url(#glow3)">
          <circle cx="55" cy="52" r="26" fill="url(#fb-grad)"/>
          <path d="M60 38h-4c-3.3 0-6 2.7-6 6v4h-4v6h4v16h6V54h4l1-6h-5v-3c0-1.1.9-2 2-2h3V38z" fill="white"/>
        </g>
      </svg>
    ),
  },
  {
    num: "03", title: "Instagram Automation", desc: "DM auto-reply, story reply", path: "/instagram",
    bg: "linear-gradient(135deg, #1a021a 0%, #200520 100%)",
    border: "rgba(225,48,108,0.4)", glow: "rgba(225,48,108,0.35)",
    glowColor: "#E1306C",
    icon: (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
        <defs>
          <filter id="glow4"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="ig-grad" cx="20%" cy="100%" r="120%"><stop offset="0%" stopColor="#fbbf24"/><stop offset="40%" stopColor="#f43f5e"/><stop offset="70%" stopColor="#a855f7"/><stop offset="100%" stopColor="#6366f1"/></radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="rgba(225,48,108,0.06)" stroke="rgba(225,48,108,0.15)" strokeWidth="1"/>
        <g filter="url(#glow4)">
          <rect x="32" y="32" width="46" height="46" rx="13" fill="url(#ig-grad)"/>
          <rect x="32" y="32" width="46" height="46" rx="13" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none"/>
          <circle cx="55" cy="55" r="11" stroke="white" strokeWidth="2.5" fill="none"/>
          <circle cx="68" cy="42" r="3" fill="white"/>
        </g>
      </svg>
    ),
  },
  {
    num: "04", title: "Telegram Automation", desc: "Bot, auto reply, broadcast", path: "/telegram",
    bg: "radial-gradient(ellipse at center,#0a1a1f,#040d10)",
    border: "rgba(6,182,212,0.6)", glow: "rgba(6,182,212,0.35)",
    glowColor: "#06b6d4",
    icon: (
      <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" width="80" height="80" alt="Telegram" style={{ filter: "drop-shadow(0 0 20px #06b6d4)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "05", title: "TikTok Automation", desc: "Auto post, hashtag suggestions", path: "/tiktok",
    bg: "radial-gradient(ellipse at center,#0a1a1f,#040d10)",
    border: "rgba(0,242,234,0.6)", glow: "rgba(0,242,234,0.35)",
    glowColor: "#00f2ea",
    localPage: "tiktok",
    icon: (
      <img src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png" width="80" height="80" alt="TikTok" style={{ filter: "drop-shadow(0 0 20px #00f2ea)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "06", title: "YouTube Automation", desc: "Auto schedule, comment reply", path: "/youtube",
    bg: "radial-gradient(ellipse at center,#2d0a0a,#1a0404)",
    border: "rgba(239,68,68,0.6)", glow: "rgba(239,68,68,0.35)",
    glowColor: "#ef4444",
    localPage: "youtube",
    icon: (
      <img src="https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" width="80" height="80" alt="YouTube" style={{ filter: "drop-shadow(0 0 20px #ef4444)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "07", title: "AI Chatbot", desc: "24/7 AI replies", path: "/chatbot",
    bg: "linear-gradient(135deg, #0d0520 0%, #12062e 100%)",
    border: "rgba(139,92,246,0.4)", glow: "rgba(139,92,246,0.35)",
    glowColor: "#a78bfa",
    icon: (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
        <defs>
          <filter id="glow1"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="brain-grad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#c084fc"/><stop offset="100%" stopColor="#7c3aed"/></radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="rgba(139,92,246,0.08)" stroke="rgba(139,92,246,0.2)" strokeWidth="1"/>
        <g filter="url(#glow1)">
          <ellipse cx="55" cy="52" rx="20" ry="22" stroke="url(#brain-grad)" strokeWidth="2.5" fill="none"/>
          <ellipse cx="47" cy="46" rx="8" ry="10" stroke="url(#brain-grad)" strokeWidth="2" fill="none"/>
          <ellipse cx="63" cy="46" rx="8" ry="10" stroke="url(#brain-grad)" strokeWidth="2" fill="none"/>
          <line x1="55" y1="30" x2="55" y2="24" stroke="#c084fc" strokeWidth="2"/>
          <line x1="39" y1="38" x2="33" y2="34" stroke="#c084fc" strokeWidth="2"/>
          <line x1="71" y1="38" x2="77" y2="34" stroke="#c084fc" strokeWidth="2"/>
          <line x1="35" y1="52" x2="29" y2="52" stroke="#c084fc" strokeWidth="2"/>
          <line x1="75" y1="52" x2="81" y2="52" stroke="#c084fc" strokeWidth="2"/>
          <circle cx="55" cy="24" r="3" fill="#c084fc"/>
          <circle cx="33" cy="34" r="3" fill="#c084fc"/>
          <circle cx="77" cy="34" r="3" fill="#c084fc"/>
          <circle cx="29" cy="52" r="3" fill="#a78bfa"/>
          <circle cx="81" cy="52" r="3" fill="#a78bfa"/>
          <line x1="47" y1="56" x2="43" y2="64" stroke="#a78bfa" strokeWidth="1.5"/>
          <line x1="55" y1="58" x2="55" y2="68" stroke="#a78bfa" strokeWidth="1.5"/>
          <line x1="63" y1="56" x2="67" y2="64" stroke="#a78bfa" strokeWidth="1.5"/>
        </g>
      </svg>
    ),
  },
  {
    num: "08", title: "AI Content Writer", desc: "Blog, caption, ad copy", path: "/content",
    bg: "radial-gradient(ellipse at center,#1a0a2e,#0d0118)",
    border: "rgba(124,58,237,0.6)", glow: "rgba(124,58,237,0.35)",
    glowColor: "#7c3aed",
    localPage: "content",
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(0 0 18px rgba(108,99,255,0.8)) drop-shadow(0 0 35px rgba(0,210,255,0.4))", pointerEvents: "none" }}>
        <defs>
          <linearGradient id="cw-penGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c63ff"/>
            <stop offset="100%" stopColor="#00d2ff"/>
          </linearGradient>
          <linearGradient id="cw-pageGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e1e4a"/>
            <stop offset="100%" stopColor="#12122e"/>
          </linearGradient>
        </defs>
        <rect x="10" y="8" width="42" height="54" rx="6" fill="url(#cw-pageGrad)" stroke="rgba(108,99,255,0.3)" strokeWidth="1"/>
        <line x1="18" y1="22" x2="44" y2="22" stroke="rgba(108,99,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="18" y1="30" x2="44" y2="30" stroke="rgba(108,99,255,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="18" y1="38" x2="36" y2="38" stroke="rgba(108,99,255,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
        <g transform="rotate(-40, 52, 52)">
          <rect x="44" y="30" width="10" height="28" rx="3" fill="url(#cw-penGrad)"/>
          <polygon points="44,58 54,58 49,70" fill="#00d2ff"/>
          <rect x="44" y="30" width="10" height="5" rx="2" fill="rgba(255,255,255,0.3)"/>
        </g>
        <circle cx="62" cy="18" r="3" fill="#00d2ff" opacity="0.9"/>
        <circle cx="70" cy="26" r="2" fill="#6c63ff" opacity="0.8"/>
        <circle cx="66" cy="10" r="1.5" fill="#ffffff" opacity="0.6"/>
        <path d="M68 20 L69.5 23 L73 20 L69.5 17 Z" fill="#00d2ff" opacity="0.7"/>
      </svg>
    ),
  },
  {
    num: "09", title: "AI Banner Designer", desc: "Generate professional banners", path: "/banner",
    bg: "linear-gradient(135deg, #1a0e00 0%, #201200 100%)",
    border: "rgba(245,158,11,0.4)", glow: "rgba(245,158,11,0.35)",
    glowColor: "#f59e0b",
    icon: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(0 0 18px rgba(255,107,53,0.8)) drop-shadow(0 0 35px rgba(247,147,30,0.4))", pointerEvents: "none" }}>
        <defs>
          <linearGradient id="bd-canvasGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6b35"/>
            <stop offset="100%" stopColor="#f7931e"/>
          </linearGradient>
          <linearGradient id="bd-frameGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e1818"/>
            <stop offset="100%" stopColor="#120e0e"/>
          </linearGradient>
        </defs>
        <rect x="8" y="16" width="50" height="36" rx="5" fill="url(#bd-frameGrad)" stroke="rgba(255,107,53,0.4)" strokeWidth="1.5"/>
        <rect x="14" y="22" width="38" height="24" rx="3" fill="rgba(255,107,53,0.08)"/>
        <rect x="16" y="24" width="34" height="8" rx="2" fill="rgba(255,107,53,0.25)"/>
        <circle cx="22" cy="38" r="4" fill="rgba(247,147,30,0.3)"/>
        <rect x="29" y="35" width="18" height="2" rx="1" fill="rgba(255,255,255,0.15)"/>
        <rect x="29" y="39" width="12" height="2" rx="1" fill="rgba(255,255,255,0.1)"/>
        <line x1="25" y1="52" x2="20" y2="64" stroke="rgba(255,107,53,0.5)" strokeWidth="2" strokeLinecap="round"/>
        <line x1="41" y1="52" x2="46" y2="64" stroke="rgba(255,107,53,0.5)" strokeWidth="2" strokeLinecap="round"/>
        <line x1="18" y1="64" x2="48" y2="64" stroke="rgba(255,107,53,0.3)" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="52" y1="28" x2="68" y2="14" stroke="url(#bd-canvasGrad)" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="52" cy="28" r="4" fill="#ff6b35"/>
        <path d="M66 12 L67 15 L70 12 L67 9 Z" fill="#f7931e" opacity="0.9"/>
        <circle cx="72" cy="18" r="2" fill="#ff6b35" opacity="0.7"/>
        <circle cx="62" cy="8" r="1.5" fill="#ffffff" opacity="0.5"/>
        <circle cx="74" cy="10" r="1" fill="#f7931e" opacity="0.6"/>
      </svg>
    ),
  },
  {
    num: "10", title: "AI Lead Generator", desc: "Lead collect, score & follow-up", path: "/lead",
    bg: "radial-gradient(ellipse at center,#052e16,#011c0a)",
    border: "rgba(34,197,94,0.6)", glow: "rgba(34,197,94,0.35)",
    glowColor: "#22c55e",
    icon: (
      <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" width="80" height="80" alt="AI Lead Generator" style={{ filter: "drop-shadow(0 0 20px #22c55e)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "11", title: "AI Digital Auditor", desc: "SEO score, recommendations", path: "/auditor",
    bg: "linear-gradient(135deg, #001520 0%, #001a28 100%)",
    border: "rgba(6,182,212,0.4)", glow: "rgba(6,182,212,0.35)",
    glowColor: "#06b6d4",
    icon: (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
        <defs>
          <filter id="glow7"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="aud-grad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#22d3ee"/><stop offset="100%" stopColor="#0891b2"/></radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="rgba(6,182,212,0.06)" stroke="rgba(6,182,212,0.15)" strokeWidth="1"/>
        <g filter="url(#glow7)">
          <circle cx="49" cy="49" r="16" stroke="url(#aud-grad)" strokeWidth="3" fill="rgba(6,182,212,0.1)"/>
          <line x1="61" y1="61" x2="76" y2="76" stroke="url(#aud-grad)" strokeWidth="4" strokeLinecap="round"/>
          <rect x="35" y="69" width="5" height="14" rx="2" fill="#22d3ee"/>
          <rect x="43" y="63" width="5" height="20" rx="2" fill="#22d3ee" opacity="0.8"/>
          <rect x="51" y="57" width="5" height="26" rx="2" fill="#22d3ee" opacity="0.6"/>
          <line x1="40" y1="44" x2="49" y2="44" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="40" y1="49" x2="58" y2="49" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
          <line x1="40" y1="54" x2="55" y2="54" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
        </g>
      </svg>
    ),
  },
  {
    num: "12", title: "AI Voice Generator", desc: "Text to speech, Bangla & English", path: "/voice",
    bg: "radial-gradient(ellipse at center,#1a0a2e,#0d0118)",
    border: "rgba(168,85,247,0.6)", glow: "rgba(168,85,247,0.35)",
    glowColor: "#a855f7",
    icon: (
      <img src="https://cdn-icons-png.flaticon.com/512/4384/4384274.png" width="80" height="80" alt="AI Voice Generator" style={{ filter: "drop-shadow(0 0 20px #a855f7)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "13", title: "Order Management", desc: "COD tracking, courier status", path: "/orders",
    bg: "linear-gradient(135deg, #001a1a 0%, #001f20 100%)",
    border: "rgba(20,184,166,0.4)", glow: "rgba(20,184,166,0.35)",
    glowColor: "#14b8a6",
    icon: (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
        <defs>
          <filter id="glow6"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="box-grad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#2dd4bf"/><stop offset="100%" stopColor="#0d9488"/></radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="rgba(20,184,166,0.06)" stroke="rgba(20,184,166,0.15)" strokeWidth="1"/>
        <g filter="url(#glow6)">
          <path d="M55 30 L78 43 L78 69 L55 82 L32 69 L32 43 Z" fill="url(#box-grad)" opacity="0.85"/>
          <path d="M55 30 L78 43 L55 56 L32 43 Z" fill="#5eead4" opacity="0.5"/>
          <path d="M55 56 L55 82" stroke="#0d9488" strokeWidth="1.5"/>
          <path d="M55 30 L55 56" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
          <path d="M32 43 L55 56 L78 43" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none"/>
          <path d="M43 36 L66 49 L66 60 L43 47 Z" fill="rgba(255,255,255,0.1)"/>
        </g>
      </svg>
    ),
  },
  {
    num: "14", title: "Invoice & Billing", desc: "Professional invoices, payment track", path: "/invoice",
    bg: "radial-gradient(ellipse at center,#2d1a00,#1a0f00)",
    border: "rgba(245,158,11,0.6)", glow: "rgba(245,158,11,0.35)",
    glowColor: "#f59e0b",
    icon: (
      <img src="https://cdn-icons-png.flaticon.com/512/2489/2489756.png" width="80" height="80" alt="Invoice & Billing" style={{ filter: "drop-shadow(0 0 20px #f59e0b)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "15", title: "Email Marketing", desc: "Auto email campaigns", path: "/email",
    bg: "radial-gradient(ellipse at center,#2d1a00,#1a0f00)",
    border: "rgba(245,158,11,0.6)", glow: "rgba(245,158,11,0.35)",
    glowColor: "#f59e0b",
    localPage: "email",
    icon: (
      <img src="https://cdn-icons-png.flaticon.com/512/561/561127.png" width="80" height="80" alt="Email" style={{ filter: "drop-shadow(0 0 20px #f59e0b)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "16", title: "AI Product Recommendation", desc: "Upsell, cross-sell & personalize", path: "/product-recommendation",
    bg: "radial-gradient(ellipse at center,#0f0a2e,#07051a)",
    border: "rgba(129,140,248,0.6)", glow: "rgba(129,140,248,0.35)",
    glowColor: "#818cf8",
    icon: (
      <img src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png" width="80" height="80" alt="AI Product Recommendation" style={{ filter: "drop-shadow(0 0 20px #818cf8)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
  {
    num: "17", title: "COD Call Confirmation", desc: "Auto call to verify COD orders",
    path: "/cod-call-confirmation",
    bg: "radial-gradient(ellipse at center,#0a1a0f,#051408)",
    border: "rgba(34,197,94,0.6)", glow: "rgba(34,197,94,0.3)",
    glowColor: "#22c55e",
    icon: (
      <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
        <defs>
          <filter id="glowCOD"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <radialGradient id="cod-grad" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#86efac"/><stop offset="100%" stopColor="#16a34a"/></radialGradient>
        </defs>
        <circle cx="55" cy="55" r="42" fill="rgba(34,197,94,0.06)" stroke="rgba(34,197,94,0.2)" strokeWidth="1"/>
        <g filter="url(#glowCOD)">
          <path d="M38 36c-2 0-4 1-5 3l-3 7c-1 2 0 4 1 6 4 8 10 15 18 20s16 8 24 7c2 0 4-1 5-3l3-6c1-2 0-4-2-5l-8-4c-2-1-4 0-5 1l-3 4c-4-2-8-5-11-9l4-3c1-1 2-3 1-5l-4-9c-1-2-3-3-5-3l-10-1z" fill="url(#cod-grad)" opacity="0.9"/>
          <circle cx="72" cy="36" r="10" fill="rgba(34,197,94,0.18)" stroke="#22c55e" strokeWidth="1.5"/>
          <path d="M68 36l3 3 5-6" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <circle cx="72" cy="36" r="5" fill="#22c55e" opacity="0.3">
          <animate attributeName="r" values="5;12;5" dur="2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite"/>
        </circle>
      </svg>
    ),
  },
  {
    id: 18,
    number: "18",
    title: "Business Suite Pro",
    description: "Team, Tasks, HR, Expenses, AI Office",
    gradient: "from-indigo-900 via-purple-900 to-violet-900",
    icon: "🏢",
    dashboardComponent: "BusinessSuite",
    cta: "Open Dashboard →",
    num: "18", desc: "Team, Tasks, HR, Expenses, AI Office",
    bg: "linear-gradient(135deg, #1e1b4b 0%, #2e1065 50%, #1e1b4b 100%)",
    border: "rgba(99,102,241,0.6)", glow: "rgba(99,102,241,0.35)",
    glowColor: "#6366f1",
    localPage: BusinessSuite,
  },
  {
    num: "19", title: "Workflow Automation", desc: "Auto payment confirm, social media reply", path: "/workflow",
    bg: "radial-gradient(ellipse at center,#0d0a2e,#07051e)",
    border: "rgba(79,70,229,0.6)", glow: "rgba(79,70,229,0.35)",
    glowColor: "#4f46e5",
    icon: (
      <img src="https://cdn-icons-png.flaticon.com/512/785/785116.png" width="80" height="80" alt="Workflow Automation" style={{ filter: "drop-shadow(0 0 20px #4f46e5)", objectFit: "contain", pointerEvents: "none" }} />
    ),
  },
];

const stats = [
  { value: 50000, suffix: "+", label: "Happy Users" },
  { value: 2000000, suffix: "+", label: "Messages Automated" },
  { value: 120, suffix: "+", label: "Countries" },
  { value: 99.9, suffix: "%", label: "Uptime" },
];

const steps = [
  { n: "1", title: "Connect Your Accounts", desc: "Facebook, WhatsApp, Instagram — একটি ক্লিকেই সংযুক্ত করুন", imgUrl: "https://cdn-icons-png.flaticon.com/512/1163/1163624.png", glowColor: "#7c3aed" },
  { n: "2", title: "Set Up Automation", desc: "টেমপ্লেট বেছে নিন বা নিজের AI workflow তৈরি করুন", imgUrl: "https://cdn-icons-png.flaticon.com/512/2593/2593501.png", glowColor: "#06b6d4" },
  { n: "3", title: "Relax & Grow", desc: "AI আপনার হয়ে কাজ করবে 24/7 — আপনি শুধু ফলাফল উপভোগ করুন", imgUrl: "https://cdn-icons-png.flaticon.com/512/3190/3190407.png", glowColor: "#22c55e" },
];

const reviews = [
  { name: "Rasul Ahmed", role: "Digital Marketer", text: "Velqo AI 2.0 সম্পূর্ণরূপে আমার ব্যবসা পরিচালনার পদ্ধতি পরিবর্তন করে দিয়েছে। WhatsApp অটোমেশন অবিশ্বাস্য!", stars: 5, avatar: "R" },
  { name: "Nusrat Jahan", role: "E-commerce Owner", text: "WhatsApp অটোমেশন অসাধারণ! আমি এখন হাজার হাজার মেসেজ স্বয়ংক্রিয়ভাবে পরিচালনা করতে পারি।", stars: 5, avatar: "N" },
  { name: "Sharif Hossain", role: "Business Owner", text: "AI Banner Designer আমার ঘণ্টার পর ঘণ্টা কাজ বাঁচিয়ে দেয়। ডিজাইন একদম প্রফেশনাল হয়।", stars: 5, avatar: "S" },
  { name: "Karim Hossain", role: "Online Shop Owner", text: "Order Management ফিচারটা আমার ব্যবসা বদলে দিয়েছে। COD tracking এখন automatic!", stars: 5, avatar: "K" },
  { name: "Tahmina Begum", role: "Content Creator", text: "AI Content Writer দিয়ে প্রতিদিন ১০টা পোস্ট লিখি। সময় বাঁচে অনেক!", stars: 5, avatar: "T" },
  { name: "Sabbir Rahman", role: "Digital Agency", text: "Facebook ও Instagram automation একসাথে manage করতে পারছি। Excellent!", stars: 5, avatar: "S" },
  { name: "Mithila Ahmed", role: "Freelancer", text: "Invoice & Billing system টা অনেক professional। Client রা খুশি হয়!", stars: 5, avatar: "M" },
];

const integrations = [
  { name: "Messenger",     color: "#0084FF", imgUrl: "https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg" },
  { name: "Telegram",      color: "#0088cc", imgUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" },
  { name: "Email",         color: "#EA4335", imgUrl: "https://cdn-icons-png.flaticon.com/512/561/561127.png" },
  { name: "Shopify",       color: "#96BF48", imgUrl: "https://cdn-icons-png.flaticon.com/512/825/825500.png" },
  { name: "WooCommerce",   color: "#7F54B3", imgUrl: "https://cdn-icons-png.flaticon.com/512/5968/5968938.png" },
  { name: "Zapier",        color: "#FF4A00", imgUrl: "https://cdn-icons-png.flaticon.com/512/5969/5969000.png" },
  { name: "Google Sheets", color: "#34A853", imgUrl: "https://cdn-icons-png.flaticon.com/512/2875/2875413.png" },
  { name: "bKash",         color: "#E2136E", imgUrl: "https://cdn-icons-png.flaticon.com/512/8748/8748422.png" },
  { name: "Nagad",         color: "#F6A623", imgUrl: "https://cdn-icons-png.flaticon.com/512/8748/8748447.png" },
];

function useCountUp(target: number, duration = 2000, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
}

function StatCard({ value, suffix, label, trigger }: { value: number; suffix: string; label: string; trigger: boolean }) {
  const count = useCountUp(value, 2000, trigger);
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 36, fontWeight: 800, color: "white" }}>
        <span className="gradient-text">
          {value >= 1000000 ? `${(count / 1000000).toFixed(1)}M` : value >= 1000 ? `${(count / 1000).toFixed(0)}K` : count === 99.9 ? "99.9" : count}{suffix}
        </span>
      </div>
      <div style={{ fontSize: 13, color: "#6060a0", marginTop: 4 }}>{label}</div>
    </div>
  );
}

function Particles() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i} style={{
          position: "absolute", left: `${Math.random() * 100}%`,
          width: Math.random() * 3 + 1, height: Math.random() * 3 + 1,
          borderRadius: "50%", background: Math.random() > 0.5 ? "#8b5cf6" : "#00d4ff",
          opacity: 0, animation: `particle-drift ${Math.random() * 15 + 10}s linear ${Math.random() * 10}s infinite`,
        }} />
      ))}
    </div>
  );
}

export default function Landing() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState("home");
  const [reviewIndex, setReviewIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"left"|"right">("right");
  const reviewTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [ctaCount, setCtaCount] = useState(0);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-100px" });
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [heroMouse, setHeroMouse] = useState({ x: 0, y: 0 });
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const startReviewTimer = () => {
    if (reviewTimerRef.current) clearInterval(reviewTimerRef.current);
    reviewTimerRef.current = setInterval(() => {
      setSlideDir("right");
      setReviewIndex(i => (i + 1) % reviews.length);
    }, 3000);
  };

  useEffect(() => {
    startReviewTimer();
    return () => { if (reviewTimerRef.current) clearInterval(reviewTimerRef.current); };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!showDemoModal) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setShowDemoModal(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [showDemoModal]);

  useEffect(() => {
    if (!ctaInView) return;
    let start = 0;
    const target = 50000;
    const duration = 1800;
    const step = 16;
    const increment = (target / duration) * step;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCtaCount(target); clearInterval(timer); }
      else setCtaCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [ctaInView]);

  if (page === "qr") return <QRCodeGenerator onBack={() => setPage("home")} />;
  if (page === "pdf") return <PDFTools onBack={() => setPage("home")} />;
  if (page === "link") return <LinkShortener onBack={() => setPage("home")} />;
  if (page === "cv") return <CVBuilder onBack={() => setPage("home")} />;
  if (page === "workflow") return <WorkflowAutomation onBack={() => setPage("home")} />;

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh", color: "#f0f0ff", position: "relative" }}>

      {/* ── Fixed background layers ── */}
      <div className="aurora-grid" />
      <div className="aurora-bg">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <ParticleCanvas />

      {/* Demo Video Modal */}
      {showDemoModal && (
        <div
          onClick={() => setShowDemoModal(false)}
          style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ position: "relative", width: "100%", maxWidth: 860, background: "linear-gradient(135deg,#0d0520,#0a0a1a)", border: "1px solid rgba(139,92,246,0.35)", borderRadius: 20, overflow: "hidden", boxShadow: "0 0 80px rgba(124,58,237,0.3), 0 40px 80px rgba(0,0,0,0.6)" }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: "1px solid rgba(139,92,246,0.15)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#7c3aed", boxShadow: "0 0 10px #7c3aed" }} />
                <span style={{ color: "white", fontWeight: 700, fontSize: 15 }}>Velqo AI 2.0 — Platform Demo</span>
              </div>
              <button
                onClick={() => setShowDemoModal(false)}
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, width: 34, height: 34, cursor: "pointer", color: "#a0a0c0", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}
              >×</button>
            </div>

            {/* Video */}
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, background: "#000" }}>
              <iframe
                src="https://www.youtube.com/embed/S300Cc_YIRo?autoplay=1&rel=0&modestbranding=1"
                title="Velqo AI 2.0 Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
              />
            </div>

            {/* Footer */}
            <div style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <p style={{ color: "#6060a0", fontSize: 13, margin: 0 }}>Watch how Velqo AI automates your social media & sales in minutes.</p>
              <button
                onClick={() => { setShowDemoModal(false); navigate("/register"); }}
                style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", color: "white", padding: "9px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }}
              >Get Started Free →</button>
            </div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes particle-drift { 0% { transform: translateY(100vh) scale(0); opacity: 0; } 10% { opacity: 0.7; } 90% { opacity: 0.7; } 100% { transform: translateY(-100px) scale(1); opacity: 0; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        @keyframes gradient-shift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes step-icon-pulse { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.08); opacity: 0.85; } }
        @keyframes line-glow { 0% { background-position: -100% 0; } 100% { background-position: 200% 0; } }
        @keyframes step-particle-drift { 0% { transform: translateY(60px) scale(0); opacity: 0; } 15% { opacity: 0.6; } 85% { opacity: 0.6; } 100% { transform: translateY(-60px) scale(1); opacity: 0; } }

        /* ── Premium hero ring animations ── */
        @keyframes hero-ring-1 { to { transform: rotate(360deg); } }
        @keyframes hero-ring-2 { to { transform: rotate(-360deg); } }
        @keyframes hero-ring-3 { 0%,100%{transform:rotate(0deg) scale(1);opacity:0.3} 50%{transform:rotate(180deg) scale(1.02);opacity:0.55} }
        @keyframes hero-glow-breathe { 0%,100%{opacity:0.55;transform:scale(1)} 50%{opacity:0.9;transform:scale(1.06)} }
        @keyframes hero-scan { 0%{top:-5%;opacity:0} 10%{opacity:0.6} 90%{opacity:0.6} 100%{top:105%;opacity:0} }
        @keyframes holo-orb { 0%,100%{transform:translateY(0) scale(1);opacity:0.5} 50%{transform:translateY(-16px) scale(1.1);opacity:0.8} }

        /* ── Text & hero ── */
        .hero-gradient-text { background: linear-gradient(90deg, #ffffff, #c4b5fd, #60a5fa, #00d4ff, #ffffff); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: gradient-shift 4s linear infinite; }

        /* ── Feature cards ── */
        .feature-card { transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease, border-color 0.35s ease; cursor: pointer; }

        /* ── Plan cards ── */
        .plan-card { transition: all 0.3s; }
        .plan-card:hover { transform: translateY(-6px); }

        /* ── Review cards ── */
        .review-card { transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease; }
        .review-card:hover { border-color: rgba(139,92,246,0.7) !important; box-shadow: 0 0 28px rgba(139,92,246,0.3) !important; transform: translateY(-3px); }
        @keyframes review-fade-in { 0% { opacity: 0; transform: scale(0.94) translateY(10px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
        .review-fade-in { animation: review-fade-in 0.35s ease forwards; }

        /* ── Nav links ── */
        .nav-link { color: #a0a0c0; text-decoration: none; font-size: 14px; transition: color 0.2s; position: relative; }
        .nav-link::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:1px; background:linear-gradient(90deg,#7c3aed,#00d4ff); transition: width 0.3s ease; }
        .nav-link:hover { color: white; }
        .nav-link:hover::after { width: 100%; }

        /* ── Integration chips ── */
        .integration-chip { transition: all 0.25s ease; }
        .integration-chip:hover { transform: scale(1.08) translateY(-2px); box-shadow: 0 0 22px var(--glow-color, rgba(139,92,246,0.5)) !important; border-color: var(--glow-color, rgba(139,92,246,0.6)) !important; }
        @keyframes slide-in-left { 0% { opacity: 0; transform: translateX(-32px); } 100% { opacity: 1; transform: translateX(0); } }
        .integration-slide-in { animation: slide-in-left 0.5s ease forwards; opacity: 0; }

        /* ── Step cards ── */
        .step-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .step-card:hover { transform: scale(1.05) !important; box-shadow: 0 20px 60px rgba(0,0,0,0.4) !important; }
        .step-icon-pulse { animation: step-icon-pulse 3s ease-in-out infinite; }
        .step-line-glow { background: linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.1) 20%, rgba(139,92,246,0.8) 50%, rgba(6,182,212,0.8) 70%, transparent 100%); background-size: 200% 100%; animation: line-glow 2.5s linear infinite; }

        /* ── Orbital badge premium glass ── */
        .orbital-badge { transition: box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease !important; }
        .orbital-badge:hover { transform: translate(-50%,-50%) scale(1.12) !important; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(8,8,14,0.88)", backdropFilter: "blur(24px) saturate(180%)", borderBottom: "1px solid rgba(139,92,246,0.0)", padding: "0 32px", display: "flex", alignItems: "center", height: 64, boxShadow: "0 1px 0 rgba(139,92,246,0.18), 0 4px 24px rgba(0,0,0,0.4)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          <img src={logoImg} alt="Velqo AI 2.0" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(139,92,246,0.5)" }} />
          <span style={{ fontWeight: 800, fontSize: 20, color: "white" }}>Velqo <span style={{ color: "#a78bfa" }}>AI 2.0</span></span>
        </div>
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {["Home", "Features", "Pricing", "Solutions", "Blog", "Contact"].map(l => {
            if (l === "Pricing") return <a key={l} href="/pricing" className="nav-link" onClick={e => { e.preventDefault(); navigate("/pricing"); }}>{l}</a>;
            if (l === "Blog") return <a key={l} href="/blog" className="nav-link" onClick={e => { e.preventDefault(); navigate("/blog"); }}>{l}</a>;
            if (l === "Solutions") return <a key={l} href="#features" className="nav-link" onClick={e => { e.preventDefault(); document.getElementById("features")?.scrollIntoView({ behavior: "smooth" }); }}>{l}</a>;
            if (l === "Contact") return <a key={l} href="/contact" className="nav-link">{l}</a>;
            return <a key={l} href={l === "Home" ? "#" : `#${l.toLowerCase()}`} className="nav-link">{l}</a>;
          })}
          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 36, height: 36, borderRadius: "50%",
                  border: `2px solid ${ROBOT_AVATARS[getAvatarIndex()].color}`,
                  boxShadow: `0 0 12px ${ROBOT_AVATARS[getAvatarIndex()].color}88`,
                  overflow: "hidden", cursor: "pointer", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
                dangerouslySetInnerHTML={{ __html: ROBOT_AVATARS[getAvatarIndex()].svg }}
              />
              <span style={{ color: "#c4b5fd", fontSize: 13, fontWeight: 600, maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user.name.split(" ")[0]}
              </span>
              <button onClick={() => navigate("/whatsapp")} style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", color: "white", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700 }}>Dashboard</button>
              <button onClick={() => logout()} style={{ background: "transparent", border: "1px solid rgba(239,68,68,0.4)", color: "#f87171", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Logout</button>
            </div>
          ) : (
            <>
              <button onClick={() => navigate("/login")} style={{ background: "transparent", border: "1px solid rgba(139,92,246,0.4)", color: "#a78bfa", padding: "8px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Login</button>
              <button onClick={() => navigate("/register")} style={{ background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)", border: "none", color: "white", padding: "8px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, boxShadow: "0 0 20px rgba(124,58,237,0.4)" }}>Get Started Free</button>
            </>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "90vh", display: "flex", alignItems: "center", overflow: "visible" }}>
        <Particles />
        {/* Cinematic background atmosphere */}
        <div style={{ position: "absolute", top: "15%", left: "5%", width: 640, height: 640, borderRadius: "50%", background: "radial-gradient(circle, rgba(109,40,217,0.18) 0%, rgba(79,70,229,0.06) 50%, transparent 70%)", pointerEvents: "none", animation: "ambient-pulse 8s ease-in-out infinite" }} />
        <div style={{ position: "absolute", top: "25%", right: "0%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.12) 0%, rgba(6,182,212,0.04) 50%, transparent 70%)", pointerEvents: "none", animation: "ambient-pulse 11s ease-in-out 2s infinite" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "40%", width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)", pointerEvents: "none", animation: "ambient-pulse 14s ease-in-out 4s infinite" }} />
        {/* Fine dot mesh overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(139,92,246,0.08) 1px, transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none", opacity: 0.7 }} />
        <div style={{ position: "relative", zIndex: 10, maxWidth: 1200, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 100, padding: "6px 16px", marginBottom: 24 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e", display: "inline-block" }} />
              <span style={{ fontSize: 12, color: "#a78bfa", fontWeight: 600 }}>AI-Powered Automation Platform</span>
            </div>
            <h1 style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.1, margin: "0 0 24px" }}>
              <span className="hero-gradient-text">Automate. Engage.</span><br />
              <span style={{ color: "white" }}>Grow </span>
              <span style={{ color: "#f59e0b", textShadow: "0 0 30px rgba(245,158,11,0.5)" }}>10X</span>
              <span style={{ color: "white" }}> Faster.</span>
            </h1>
            <p style={{ fontSize: 16, color: "#8080b0", lineHeight: 1.7, marginBottom: 8 }}>
              Our AI automates Facebook, WhatsApp, Instagram and more.<br />
              <span style={{ color: "#a078d0" }}>সময় বাঁচান, এনগেজমেন্ট বাড়ান এবং অটোপাইলটে ব্যবসা করুন।</span>
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
              <button onClick={() => navigate("/register")} style={{ background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)", border: "none", color: "white", padding: "14px 28px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 700, boxShadow: "0 0 30px rgba(124,58,237,0.5)", display: "flex", alignItems: "center", gap: 8 }}>ফ্রি শুরু করুন →</button>
              <button onClick={() => setShowDemoModal(true)} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", color: "white", padding: "14px 28px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>▶ Demo দেখুন</button>
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 28, fontSize: 13, color: "#6060a0" }}>
              <span>✓ No Credit Card Required</span>
              <span>✓ 7 Days Free Trial</span>
              <span>✓ Easy Setup</span>
            </div>
          </div>

          {/* ════ PREMIUM AI VISUAL — Human + Robot + Holographic Hub ════ */}
          <div
            ref={heroVisualRef}
            onMouseMove={e => {
              const r = heroVisualRef.current?.getBoundingClientRect();
              if (!r) return;
              setHeroMouse({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
            }}
            onMouseLeave={() => setHeroMouse({ x: 0, y: 0 })}
            style={{ position: "relative", width: "100%", height: 600, display: "flex", alignItems: "center", justifyContent: "center" }}
          >

            {/* ── Orbit ring tracks ── */}
            <div className="orbit-track" style={{ width: 380, height: 380 }}/>
            <div className="orbit-track" style={{ width: 496, height: 496, borderColor: "rgba(0,212,255,0.07)" }}/>

            {/* ══ SVG SCENE: AI Human + Robot + Holographic Hub ══ */}
            <svg viewBox="0 0 540 540" width="100%" height="100%" style={{
              position: "absolute", overflow: "visible",
              transform: `translate(${heroMouse.x * 6}px, ${heroMouse.y * 6}px)`,
              transition: "transform 0.5s ease-out",
            }}>
              <defs>
                <radialGradient id="hgHuman" cx="50%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="rgba(139,92,246,0.6)"/>
                  <stop offset="100%" stopColor="rgba(60,20,120,0)"/>
                </radialGradient>
                <radialGradient id="hgRobot" cx="50%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="rgba(0,212,255,0.55)"/>
                  <stop offset="100%" stopColor="rgba(0,60,120,0)"/>
                </radialGradient>
                <radialGradient id="hgHubGlass" cx="50%" cy="28%" r="80%">
                  <stop offset="0%" stopColor="rgba(26,12,62,0.97)"/>
                  <stop offset="100%" stopColor="rgba(4,3,14,0.98)"/>
                </radialGradient>
                <radialGradient id="hgCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="white"/>
                  <stop offset="40%" stopColor="rgba(200,180,255,0.9)"/>
                  <stop offset="100%" stopColor="rgba(109,40,217,0)"/>
                </radialGradient>
                <linearGradient id="hgRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6"/>
                  <stop offset="50%" stopColor="#00d4ff"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
                <linearGradient id="hgScan" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent"/>
                  <stop offset="40%" stopColor="rgba(0,212,255,0.75)"/>
                  <stop offset="60%" stopColor="rgba(139,92,246,0.55)"/>
                  <stop offset="100%" stopColor="transparent"/>
                </linearGradient>
                <filter id="hfBlur4"><feGaussianBlur stdDeviation="4"/></filter>
                <filter id="hfBlur14"><feGaussianBlur stdDeviation="14"/></filter>
                <filter id="hfBlur22"><feGaussianBlur stdDeviation="22"/></filter>
                <filter id="hfCoreDot"><feGaussianBlur stdDeviation="3"/></filter>
                <pattern id="hpHex" x="0" y="0" width="46" height="40" patternUnits="userSpaceOnUse">
                  <polygon points="23,1 45,12 45,34 23,45 1,34 1,12" fill="none" stroke="#7c3aed" strokeWidth="0.5"/>
                </pattern>
                <clipPath id="hubClip"><circle cx="270" cy="255" r="67"/></clipPath>
              </defs>

              {/* Hex background */}
              <rect width="540" height="540" fill="url(#hpHex)" opacity="0.055"/>

              {/* Volumetric ambient glows */}
              <ellipse cx="148" cy="250" rx="120" ry="168" fill="url(#hgHuman)" filter="url(#hfBlur22)" opacity="0.85"/>
              <ellipse cx="392" cy="250" rx="120" ry="168" fill="url(#hgRobot)"  filter="url(#hfBlur22)" opacity="0.85"/>
              <ellipse cx="270" cy="252" rx="108" ry="108" fill="rgba(109,40,217,0.18)" filter="url(#hfBlur22)"/>

              {/* Neural lines: hub → orbital positions */}
              {[0,60,120,180,240,300].map(a => {
                const rad = (a - 90) * Math.PI / 180;
                const orb = a % 120 === 0 ? 190 : 248;
                return <line key={`nn-${a}`}
                  x1="270" y1="255"
                  x2={270 + Math.cos(rad) * orb}
                  y2={255 + Math.sin(rad) * orb}
                  stroke={a % 120 === 0 ? "rgba(139,92,246,0.13)" : "rgba(0,212,255,0.09)"}
                  strokeWidth="1" strokeDasharray="3 8"/>;
              })}

              {/* ═══ AI HUMAN ASSISTANT (LEFT) ═══ */}
              <g transform="translate(148, 250)">
                <ellipse cx="0" cy="-15" rx="52" ry="118" fill="url(#hgHuman)" filter="url(#hfBlur14)" opacity="0.55"/>
                {/* Neural halo */}
                <circle cx="0" cy="-96" r="35" fill="none" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="3 7"/>
                {/* Head */}
                <ellipse cx="0" cy="-96" rx="25" ry="29" fill="rgba(12,5,38,0.95)" stroke="rgba(139,92,246,0.7)" strokeWidth="1.5"/>
                <ellipse cx="-7" cy="-106" rx="9" ry="6" fill="rgba(255,255,255,0.04)"/>
                {/* Forehead AI chip */}
                <rect x="-9" y="-112" width="18" height="11" rx="3" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.65)" strokeWidth="0.75"/>
                <line x1="-5" y1="-107" x2="5" y2="-107" stroke="rgba(0,212,255,0.65)" strokeWidth="0.75"/>
                <circle cx="0" cy="-109" r="1.5" fill="rgba(0,212,255,0.95)"/>
                {/* Eyes */}
                <rect x="-14" y="-104" width="11" height="5.5" rx="2.5" fill="rgba(0,212,255,0.1)" stroke="rgba(0,212,255,0.9)" strokeWidth="0.75"/>
                <rect x="3"   y="-104" width="11" height="5.5" rx="2.5" fill="rgba(0,212,255,0.1)" stroke="rgba(0,212,255,0.9)" strokeWidth="0.75"/>
                <rect x="-12" y="-103" width="6" height="2.5" rx="1" fill="rgba(0,212,255,1)"/>
                <rect x="5"   y="-103" width="6" height="2.5" rx="1" fill="rgba(0,212,255,1)"/>
                <path d="M-8,-84 Q0,-79 8,-84" fill="none" stroke="rgba(139,92,246,0.5)" strokeWidth="1" strokeLinecap="round"/>
                {/* Neck */}
                <rect x="-9" y="-67" width="18" height="15" rx="7" fill="rgba(42,20,95,0.85)" stroke="rgba(139,92,246,0.35)" strokeWidth="0.5"/>
                {/* Body */}
                <path d="M-29,-53 Q-34,-14 -31,66 L31,66 Q34,-14 29,-53 Q18,-61 0,-61 Q-18,-61 -29,-53 Z" fill="rgba(34,16,92,0.88)" stroke="rgba(139,92,246,0.35)" strokeWidth="0.75"/>
                <path d="M-29,-53 Q-34,-14 -31,66 L-27,66 Q-30,-14 -25,-53 Z" fill="rgba(139,92,246,0.07)"/>
                {/* Lapels */}
                <path d="M-10,-53 L0,-38 L10,-53" fill="rgba(0,0,0,0.3)" stroke="rgba(139,92,246,0.3)" strokeWidth="0.5"/>
                <path d="M-6,-53 L0,-42 L6,-53" fill="rgba(255,255,255,0.05)"/>
                {/* Chest badge */}
                <circle cx="0" cy="-23" r="10" fill="rgba(0,212,255,0.06)" stroke="rgba(0,212,255,0.65)" strokeWidth="1"/>
                <circle cx="0" cy="-23" r="4.5" fill="rgba(0,212,255,0.8)"/>
                <circle cx="0" cy="-23" r="1.8" fill="white"/>
                <line x1="-19" y1="-9" x2="-11" y2="-9" stroke="rgba(139,92,246,0.35)" strokeWidth="0.5"/>
                <line x1="11"  y1="-9" x2="19"  y2="-9" stroke="rgba(139,92,246,0.35)" strokeWidth="0.5"/>
                {/* Arms */}
                <path d="M-29,-51 Q-50,-30 -52,14" stroke="rgba(28,12,82,0.95)" strokeWidth="15" fill="none" strokeLinecap="round"/>
                <path d="M-29,-51 Q-50,-30 -52,14" stroke="rgba(139,92,246,0.27)" strokeWidth="16" fill="none" strokeLinecap="round"/>
                <path d="M29,-51  Q52,-26  56,18"  stroke="rgba(28,12,82,0.95)" strokeWidth="15" fill="none" strokeLinecap="round"/>
                <path d="M29,-51  Q52,-26  56,18"  stroke="rgba(139,92,246,0.27)" strokeWidth="16" fill="none" strokeLinecap="round"/>
                {/* Holo display right hand */}
                <rect x="48" y="12" width="46" height="28" rx="5" fill="rgba(0,212,255,0.04)" stroke="rgba(0,212,255,0.58)" strokeWidth="0.75"/>
                <line x1="53" y1="18" x2="89" y2="18" stroke="rgba(0,212,255,0.58)" strokeWidth="0.75"/>
                <line x1="53" y1="22" x2="80" y2="22" stroke="rgba(0,212,255,0.4)"  strokeWidth="0.75"/>
                <line x1="53" y1="26" x2="86" y2="26" stroke="rgba(0,212,255,0.28)" strokeWidth="0.75"/>
                {[0,6,12,18,24].map((x,i) => <rect key={x} x={54+x} y={30-(i%3===1?6:i%3===2?9:4)} width="4" height={i%3===1?6:i%3===2?9:4} rx="1" fill={`rgba(0,212,255,${0.35+i*0.12})`}/>)}
                {/* Legs */}
                <path d="M-14,66 Q-15,104 -14,138" stroke="rgba(20,8,62,0.97)" strokeWidth="20" fill="none" strokeLinecap="round"/>
                <path d="M14,66  Q15,104  14,138"  stroke="rgba(20,8,62,0.97)" strokeWidth="20" fill="none" strokeLinecap="round"/>
                <path d="M-14,66 Q-15,104 -14,138" stroke="rgba(139,92,246,0.18)" strokeWidth="21" fill="none" strokeLinecap="round"/>
                <path d="M14,66  Q15,104  14,138"  stroke="rgba(139,92,246,0.18)" strokeWidth="21" fill="none" strokeLinecap="round"/>
                <circle cx="-14" cy="102" r="6" fill="rgba(0,0,0,0.5)" stroke="rgba(139,92,246,0.45)" strokeWidth="0.75"/>
                <circle cx="14"  cy="102" r="6" fill="rgba(0,0,0,0.5)" stroke="rgba(139,92,246,0.45)" strokeWidth="0.75"/>
                <ellipse cx="-14" cy="140" rx="15" ry="6.5" fill="rgba(14,5,48,0.97)" stroke="rgba(139,92,246,0.4)" strokeWidth="0.75"/>
                <ellipse cx="14"  cy="140" rx="15" ry="6.5" fill="rgba(14,5,48,0.97)" stroke="rgba(139,92,246,0.4)" strokeWidth="0.75"/>
                <ellipse cx="0" cy="150" rx="46" ry="6" fill="rgba(139,92,246,0.1)" filter="url(#hfBlur4)"/>
              </g>

              {/* ═══ FUTURISTIC ROBOT / ANDROID (RIGHT) ═══ */}
              <g transform="translate(392, 250)">
                <ellipse cx="0" cy="-14" rx="56" ry="125" fill="url(#hgRobot)" filter="url(#hfBlur14)" opacity="0.52"/>
                {/* Main antenna */}
                <line x1="0"   y1="-118" x2="0"   y2="-136" stroke="rgba(0,212,255,0.9)"  strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="0" cy="-139" r="4.5" fill="rgba(0,212,255,1)" filter="url(#hfCoreDot)"/>
                <circle cx="0" cy="-139" r="2"   fill="white"/>
                <line x1="-15" y1="-118" x2="-23" y2="-133" stroke="rgba(0,212,255,0.5)" strokeWidth="1" strokeLinecap="round"/>
                <circle cx="-25" cy="-136" r="3" fill="rgba(0,212,255,0.8)"/>
                <line x1="15"  y1="-118" x2="23"  y2="-133" stroke="rgba(0,212,255,0.5)" strokeWidth="1" strokeLinecap="round"/>
                <circle cx="25"  cy="-136" r="3" fill="rgba(0,212,255,0.8)"/>
                {/* Head block */}
                <rect x="-27" y="-118" width="54" height="52" rx="9" fill="rgba(3,9,30,0.97)" stroke="rgba(0,212,255,0.7)" strokeWidth="1.5"/>
                <rect x="-27" y="-118" width="11" height="3" fill="rgba(0,212,255,0.85)"/>
                <rect x="16"  y="-118" width="11" height="3" fill="rgba(0,212,255,0.85)"/>
                <rect x="-27" y="-70"  width="11" height="3" fill="rgba(0,212,255,0.55)"/>
                <rect x="16"  y="-70"  width="11" height="3" fill="rgba(0,212,255,0.55)"/>
                {/* Visor */}
                <rect x="-21" y="-112" width="42" height="24" rx="4" fill="rgba(0,3,20,0.97)" stroke="rgba(0,212,255,0.3)" strokeWidth="0.75"/>
                <line x1="-17" y1="-106" x2="17"  y2="-106" stroke="rgba(0,212,255,0.9)"  strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="-17" y1="-102" x2="11"  y2="-102" stroke="rgba(0,212,255,0.55)" strokeWidth="1"   strokeLinecap="round"/>
                <line x1="-17" y1="-98"  x2="15"  y2="-98"  stroke="rgba(0,212,255,0.7)"  strokeWidth="1"   strokeLinecap="round"/>
                <line x1="-17" y1="-94"  x2="8"   y2="-94"  stroke="rgba(0,212,255,0.4)"  strokeWidth="1"   strokeLinecap="round"/>
                <circle cx="-8"  cy="-104" r="5" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.9)" strokeWidth="0.75"/>
                <circle cx="8"   cy="-104" r="5" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.9)" strokeWidth="0.75"/>
                <circle cx="-8"  cy="-104" r="2" fill="rgba(0,212,255,1)"/>
                <circle cx="8"   cy="-104" r="2" fill="rgba(0,212,255,1)"/>
                {/* Head side panels */}
                <rect x="-31" y="-108" width="5" height="20" rx="2" fill="rgba(0,212,255,0.14)" stroke="rgba(0,212,255,0.48)" strokeWidth="0.5"/>
                <rect x="26"  y="-108" width="5" height="20" rx="2" fill="rgba(0,212,255,0.14)" stroke="rgba(0,212,255,0.48)" strokeWidth="0.5"/>
                {/* Neck */}
                <rect x="-11" y="-66" width="22" height="16" rx="5" fill="rgba(0,212,255,0.07)" stroke="rgba(0,212,255,0.48)" strokeWidth="0.75"/>
                <line x1="-7" y1="-62" x2="7" y2="-62" stroke="rgba(0,212,255,0.35)" strokeWidth="1"/>
                <line x1="-7" y1="-58" x2="7" y2="-58" stroke="rgba(0,212,255,0.22)" strokeWidth="1"/>
                {/* Shoulders */}
                <path d="M-27,-50 L-42,-40 L-40,2 L-27,2 Z" fill="rgba(3,12,40,0.97)" stroke="rgba(0,212,255,0.44)" strokeWidth="0.75"/>
                <path d="M27,-50  L42,-40  L40,2  L27,2  Z" fill="rgba(3,12,40,0.97)" stroke="rgba(0,212,255,0.44)" strokeWidth="0.75"/>
                <circle cx="-35" cy="-44" r="8" fill="rgba(0,212,255,0.1)" stroke="rgba(0,212,255,0.7)" strokeWidth="1"/>
                <circle cx="-35" cy="-44" r="3" fill="rgba(0,212,255,0.75)"/>
                <circle cx="35"  cy="-44" r="8" fill="rgba(0,212,255,0.1)" stroke="rgba(0,212,255,0.7)" strokeWidth="1"/>
                <circle cx="35"  cy="-44" r="3" fill="rgba(0,212,255,0.75)"/>
                {/* Chest */}
                <path d="M-27,-50 L-30,70 L30,70 L27,-50 Z" fill="rgba(3,9,28,0.97)" stroke="rgba(0,212,255,0.3)" strokeWidth="0.75"/>
                <rect x="-22" y="-46" width="44" height="38" rx="6" fill="rgba(0,0,0,0.62)" stroke="rgba(0,212,255,0.4)" strokeWidth="0.75"/>
                <line x1="-18" y1="-38" x2="-7" y2="-38" stroke="rgba(0,212,255,0.65)" strokeWidth="0.75"/>
                <line x1="-7"  y1="-38" x2="-7" y2="-30" stroke="rgba(0,212,255,0.65)" strokeWidth="0.75"/>
                <circle cx="10" cy="-30" r="7"  fill="rgba(0,212,255,0.1)"  stroke="rgba(0,212,255,0.85)" strokeWidth="1"/>
                <circle cx="10" cy="-30" r="3"  fill="rgba(0,212,255,0.95)"/>
                <circle cx="10" cy="-30" r="1.2" fill="white"/>
                <line x1="-18" y1="-20" x2="5"  y2="-20" stroke="rgba(139,92,246,0.58)" strokeWidth="0.75"/>
                <line x1="-18" y1="-16" x2="19" y2="-16" stroke="rgba(139,92,246,0.4)"  strokeWidth="0.75"/>
                <line x1="-18" y1="-12" x2="10" y2="-12" stroke="rgba(0,212,255,0.3)"   strokeWidth="0.75"/>
                {/* Arms */}
                <path d="M-41,-40 Q-60,-20 -58,20" stroke="rgba(3,9,28,0.97)" strokeWidth="14" fill="none" strokeLinecap="round"/>
                <path d="M-41,-40 Q-60,-20 -58,20" stroke="rgba(0,212,255,0.22)" strokeWidth="15" fill="none" strokeLinecap="round"/>
                <circle cx="-56" cy="-8" r="6.5" fill="rgba(0,212,255,0.12)" stroke="rgba(0,212,255,0.58)" strokeWidth="0.75"/>
                <circle cx="-56" cy="-8" r="2.5" fill="rgba(0,212,255,0.65)"/>
                <path d="M41,-40  Q60,-18  58,22"  stroke="rgba(3,9,28,0.97)" strokeWidth="14" fill="none" strokeLinecap="round"/>
                <path d="M41,-40  Q60,-18  58,22"  stroke="rgba(0,212,255,0.22)" strokeWidth="15" fill="none" strokeLinecap="round"/>
                <circle cx="56"  cy="-6"  r="6.5" fill="rgba(0,212,255,0.12)" stroke="rgba(0,212,255,0.58)" strokeWidth="0.75"/>
                <circle cx="56"  cy="-6"  r="2.5" fill="rgba(0,212,255,0.65)"/>
                {/* Left hand display */}
                <rect x="-92" y="12" width="34" height="22" rx="4" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.58)" strokeWidth="0.75"/>
                <line x1="-88" y1="18" x2="-62" y2="18" stroke="rgba(139,92,246,0.65)" strokeWidth="0.75"/>
                <line x1="-88" y1="22" x2="-72" y2="22" stroke="rgba(139,92,246,0.42)" strokeWidth="0.75"/>
                <circle cx="-86" cy="29" r="2" fill="rgba(34,197,94,0.9)"/>
                <circle cx="-80" cy="29" r="2" fill="rgba(0,212,255,0.9)"/>
                <circle cx="-74" cy="29" r="2" fill="rgba(139,92,246,0.9)"/>
                {/* Legs */}
                <rect x="-27" y="70" width="21" height="68" rx="7" fill="rgba(3,9,28,0.97)" stroke="rgba(0,212,255,0.32)" strokeWidth="0.75"/>
                <rect x="6"   y="70" width="21" height="68" rx="7" fill="rgba(3,9,28,0.97)" stroke="rgba(0,212,255,0.32)" strokeWidth="0.75"/>
                <rect x="-27" y="70" width="6"  height="68" rx="4" fill="rgba(0,212,255,0.04)"/>
                <rect x="6"   y="70" width="6"  height="68" rx="4" fill="rgba(0,212,255,0.04)"/>
                <circle cx="-16" cy="104" r="7.5" fill="rgba(0,212,255,0.1)" stroke="rgba(0,212,255,0.58)" strokeWidth="0.75"/>
                <circle cx="-16" cy="104" r="3"   fill="rgba(0,212,255,0.65)"/>
                <circle cx="16"  cy="104" r="7.5" fill="rgba(0,212,255,0.1)" stroke="rgba(0,212,255,0.58)" strokeWidth="0.75"/>
                <circle cx="16"  cy="104" r="3"   fill="rgba(0,212,255,0.65)"/>
                <rect x="-31" y="134" width="28" height="12" rx="5" fill="rgba(2,5,22,0.98)" stroke="rgba(0,212,255,0.45)" strokeWidth="0.75"/>
                <rect x="3"   y="134" width="28" height="12" rx="5" fill="rgba(2,5,22,0.98)" stroke="rgba(0,212,255,0.45)" strokeWidth="0.75"/>
                <ellipse cx="0" cy="150" rx="50" ry="7" fill="rgba(0,212,255,0.09)" filter="url(#hfBlur4)"/>
              </g>

              {/* ═══ CENTRAL HOLOGRAPHIC HUB ═══ */}
              <g transform="translate(270, 255)">
                {/* Hub ambient glow */}
                <circle cx="0" cy="0" r="108" fill="rgba(109,40,217,0.14)" filter="url(#hfBlur22)"/>

                {/* Outer dashed ring — slow CW */}
                <g>
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="60s" repeatCount="indefinite"/>
                  <circle cx="0" cy="0" r="110" fill="none" stroke="rgba(139,92,246,0.16)" strokeWidth="1" strokeDasharray="7 14"/>
                  <circle cx="110" cy="0" r="3.5" fill="rgba(139,92,246,0.65)"/>
                </g>
                {/* Gradient ring — CW */}
                <g>
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="26s" repeatCount="indefinite"/>
                  <circle cx="0" cy="0" r="93" fill="none" stroke="url(#hgRingGrad)" strokeWidth="2.5" strokeDasharray="24 10"/>
                  <circle cx="93"  cy="0" r="5.5" fill="#00d4ff" filter="url(#hfCoreDot)"/>
                  <circle cx="-93" cy="0" r="4"   fill="#8b5cf6"/>
                </g>
                {/* Data arc — CCW, 98% */}
                <g>
                  <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="20s" repeatCount="indefinite"/>
                  <circle cx="0" cy="0" r="79" fill="none" stroke="rgba(0,212,255,0.48)" strokeWidth="2.5"
                    strokeDasharray="487 496" transform="rotate(-90)"/>
                  <circle cx="0" cy="-79" r="4.5" fill="rgba(0,212,255,1)" filter="url(#hfCoreDot)"/>
                </g>
                {/* Hub glass core */}
                <circle cx="0" cy="0" r="69" fill="url(#hgHubGlass)" stroke="rgba(139,92,246,0.58)" strokeWidth="1.5"/>
                <circle cx="0" cy="0" r="69" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
                {/* Hub scan line */}
                <rect x="-66" y="-1.5" width="132" height="3" fill="url(#hgScan)" clipPath="url(#hubClip)">
                  <animateTransform attributeName="transform" type="translate" from="0 -64" to="0 64" dur="3s" repeatCount="indefinite"/>
                </rect>
                {/* Inner rings */}
                <circle cx="0" cy="0" r="56" fill="none" stroke="rgba(139,92,246,0.12)" strokeWidth="0.75" strokeDasharray="2 5"/>
                <circle cx="0" cy="0" r="40" fill="none" stroke="rgba(0,212,255,0.1)"   strokeWidth="0.75"/>
                {/* Radial spokes */}
                {[0,60,120,180,240,300].map(a => (
                  <line key={`sp-${a}`}
                    x1={Math.cos(a*Math.PI/180)*26} y1={Math.sin(a*Math.PI/180)*26}
                    x2={Math.cos(a*Math.PI/180)*60} y2={Math.sin(a*Math.PI/180)*60}
                    stroke="rgba(139,92,246,0.14)" strokeWidth="0.75"/>
                ))}
                {/* Data nodes */}
                {[0,60,120,180,240,300].map((a,i) => (
                  <circle key={`nd-${a}`}
                    cx={Math.cos(a*Math.PI/180)*53}
                    cy={Math.sin(a*Math.PI/180)*53}
                    r="4.5"
                    fill={i%2===0 ? "rgba(139,92,246,0.65)" : "rgba(0,212,255,0.65)"}
                    stroke={i%2===0 ? "rgba(139,92,246,1)" : "rgba(0,212,255,1)"}
                    strokeWidth="0.75"/>
                ))}
                {/* Hub label */}
                <text x="0" y="63" textAnchor="middle" fill="rgba(139,92,246,0.62)" fontSize="7.5" fontFamily="monospace" letterSpacing="2.5" fontWeight="700">VELQO · AI · CORE</text>
                {/* Central neural orb */}
                <circle cx="0" cy="0" r="25" fill="rgba(109,40,217,0.28)" filter="url(#hfCoreDot)"/>
                <circle cx="0" cy="0" r="18" fill="rgba(12,5,38,0.96)"/>
                <circle cx="0" cy="0" r="13" fill="url(#hgCore)" opacity="0.9"/>
                <circle cx="0" cy="0" r="5"  fill="white" opacity="0.92"/>
              </g>
            </svg>

            {/* ══ ORBITAL BADGE BUTTONS ══ */}
            {[
              { label:"WhatsApp",  color:"#25D366", icon:"https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",                                  path:"/whatsapp",  anim:"orb-i0", dur:22 },
              { label:"Instagram", color:"#E1306C", icon:"https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png",                             path:"/instagram", anim:"orb-i1", dur:18 },
              { label:"TikTok",    color:"#69C9D0", icon:"https://cdn-icons-png.flaticon.com/512/3046/3046121.png",                                            path:"/tiktok",    anim:"orb-i2", dur:26 },
              { label:"Facebook",  color:"#1877F2", icon:"https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",                 path:"/facebook",  anim:"orb-o0", dur:30 },
              { label:"Telegram",  color:"#2AABEE", icon:"https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg",                              path:"/telegram",  anim:"orb-o1", dur:24 },
              { label:"YouTube",   color:"#FF0000", icon:"https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg",         path:"/youtube",   anim:"orb-o2", dur:20 },
            ].map(b => (
              <div key={b.label} style={{ position:"absolute", top:"50%", left:"50%", width:0, height:0, animation:`${b.anim} ${b.dur}s linear infinite`, zIndex:20 }}>
                <button onClick={() => navigate(b.path)} style={{
                  position:"absolute", left:"-56px", top:"-19px",
                  background:"rgba(4,2,16,0.92)",
                  border:`1px solid ${b.color}72`,
                  borderRadius:14, padding:"9px 16px",
                  display:"flex", alignItems:"center", gap:8,
                  boxShadow:`0 0 26px ${b.color}48, 0 8px 28px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.09)`,
                  cursor:"pointer", color:"white", fontSize:12, fontWeight:700,
                  backdropFilter:"blur(22px) saturate(170%)", WebkitBackdropFilter:"blur(22px) saturate(170%)",
                  whiteSpace:"nowrap", letterSpacing:"0.03em",
                  transition:"box-shadow 0.3s ease, border-color 0.3s ease",
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLButtonElement; el.style.borderColor=b.color+"cc"; el.style.boxShadow=`0 0 44px ${b.color}72,0 10px 36px rgba(0,0,0,0.75),inset 0 1px 0 rgba(255,255,255,0.13)`; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.borderColor=b.color+"72"; el.style.boxShadow=`0 0 26px ${b.color}48,0 8px 28px rgba(0,0,0,0.72),inset 0 1px 0 rgba(255,255,255,0.09)`; }}
                >
                  <img src={b.icon} alt={b.label} style={{ width:18, height:18, objectFit:"contain", filter:`drop-shadow(0 0 5px ${b.color}99)` }}/>
                  {b.label}
                </button>
              </div>
            ))}

            {/* ══ FLOATING ANALYTICS PANEL ══ */}
            <div style={{
              position:"absolute", bottom:14, left:"3%",
              transform:`translate(${heroMouse.x * -18}px, ${heroMouse.y * -12}px)`,
              transition:"transform 0.35s ease-out",
              background:"rgba(4,2,16,0.93)", backdropFilter:"blur(24px) saturate(160%)",
              border:"1px solid rgba(139,92,246,0.42)", borderRadius:18, padding:"14px 20px",
              boxShadow:"0 14px 44px rgba(0,0,0,0.68), 0 0 30px rgba(139,92,246,0.12), inset 0 1px 0 rgba(255,255,255,0.07)",
              zIndex:30, minWidth:222, animation:"float 10s ease-in-out infinite",
            }}>
              <div style={{ fontSize:9, color:"#a78bfa", fontWeight:800, letterSpacing:"0.12em", marginBottom:12, display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 8px #22c55e", animation:"hero-glow-breathe 1.5s ease-in-out infinite" }}/>
                LIVE ANALYTICS
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"9px 18px" }}>
                {[
                  { val:"50K+", label:"Conversations", color:"#a78bfa" },
                  { val:"98%",  label:"Response Rate",  color:"#00d4ff" },
                  { val:"24/7", label:"Automation",     color:"#22c55e" },
                  { val:"6+",   label:"Platforms",      color:"#f59e0b" },
                ].map(({ val, label, color }) => (
                  <div key={label}>
                    <div style={{ fontSize:19, fontWeight:900, color, lineHeight:1.1, letterSpacing:"-0.02em" }}>{val}</div>
                    <div style={{ fontSize:9, color:"rgba(255,255,255,0.42)", fontWeight:500, marginTop:2 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ══ AMBIENT PARTICLES ══ */}
            {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i => (
              <div key={i} style={{
                position:"absolute",
                left:`${(i*17+8)%100}%`, top:`${(i*29+6)%100}%`,
                width: i%4===0?3:i%3===0?2:1.5, height: i%4===0?3:i%3===0?2:1.5,
                borderRadius:"50%",
                background: i%2===0?`rgba(139,92,246,${0.45+(i%4)*0.1})`:`rgba(0,212,255,${0.38+(i%4)*0.1})`,
                animation:`particle-drift ${10+(i%8)}s linear ${(i*1.2)%7}s infinite`,
                pointerEvents:"none",
              }}/>
            ))}

          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} style={{ padding: "48px 32px", borderTop: "1px solid rgba(139,92,246,0.12)", borderBottom: "1px solid rgba(139,92,246,0.08)", background: "linear-gradient(180deg, rgba(12,12,22,0.8) 0%, rgba(8,8,16,0.95) 100%)", backdropFilter: "blur(12px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, textAlign: "center" }}>
          {stats.map(s => (
            <div key={s.label} className="stat-glass">
              <StatCard {...s} trigger={statsVisible} />
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "100px 32px", background: "#07070f" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeUp style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "inline-block", background: "transparent", border: "1px solid rgba(139,92,246,0.35)", borderRadius: 100, padding: "5px 20px", marginBottom: 24 }}>
              <span style={{ fontSize: 11, color: "#a78bfa", fontWeight: 700, letterSpacing: "0.12em" }}>POWERFUL FEATURES</span>
            </div>
            <h2 style={{ fontSize: 48, fontWeight: 900, margin: "0 0 16px", color: "white", lineHeight: 1.15 }}>
              Everything you need to<br />
              <span style={{ background: "linear-gradient(90deg,#a855f7,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>automate</span>
              {" "}<span style={{ color: "white" }}>and</span>{" "}
              <span style={{ background: "linear-gradient(90deg,#38bdf8,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>grow</span>
            </h2>
            <p style={{ color: "#5050a0", fontSize: 15, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              All-in-one platform to automate conversations, design stunning banners,<br />manage orders, and scale your business effortlessly.
            </p>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {featureCards.map((f, i) => (
              <AnimatedCard
                key={"f-" + f.num}
                index={i}
                onClick={() => (f as any).localPage ? setPage((f as any).localPage) : navigate((f as any).path)}
                style={{
                  background: f.bg,
                  border: `1px solid ${f.border}`,
                  borderRadius: 18,
                  padding: "28px 24px 24px",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: `0 0 30px ${f.glow}, inset 0 0 60px rgba(0,0,0,0.4)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  minHeight: 280,
                }}
              >
                <div style={{
                  position: "absolute", top: 14, left: 14,
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.5)",
                  letterSpacing: "0.05em"
                }}>{f.num}</div>
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 40%, ${f.glow} 0%, transparent 70%)`, pointerEvents: "none" }} />
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 16, position: "relative", zIndex: 1 }}>
                  {f.icon}
                </div>
                <div style={{ textAlign: "center", marginTop: 12, position: "relative", zIndex: 1 }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 800, color: "white" }}>{f.title}</h3>
                  <p style={{ margin: "0 0 12px", color: "#6060a0", fontSize: 13 }}>{f.desc}</p>
                  <div style={{ fontSize: 12, color: f.glowColor, fontWeight: 600, opacity: 0.85 }}>Open Dashboard →</div>
                </div>
              </AnimatedCard>
            ))}
          </div>

          {/* DIVIDER */}
          <div style={{ margin: "64px 0 48px", display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 100, padding: "8px 24px" }}>
              <span style={{ fontSize: 20 }}>🛠️</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: "white", letterSpacing: "0.04em" }}>Free Tools</span>
              <span style={{ background: "rgba(34,197,94,0.15)", color: "#22c55e", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 100, border: "1px solid rgba(34,197,94,0.3)" }}>100% FREE</span>
            </div>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.3), transparent)" }} />
          </div>

          {/* FREE TOOLS CARDS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {[
              { id: "01", title: "QR Code Generator", subtitle: "WhatsApp, URL, WiFi QR বানান", icon: "https://cdn-icons-png.flaticon.com/512/2232/2232688.png", glowColor: "#22c55e", border: "rgba(34,197,94,0.6)", bg: "radial-gradient(ellipse at center,#052e16,#011c0a)", page: "qr" },
              { id: "02", title: "PDF Tools", subtitle: "Merge, split, compress PDF", icon: "https://cdn-icons-png.flaticon.com/512/4208/4208479.png", glowColor: "#ef4444", border: "rgba(239,68,68,0.6)", bg: "radial-gradient(ellipse at center,#2d0a0a,#1a0404)", page: "pdf" },
              { id: "03", title: "Link Shortener", subtitle: "Short link + click tracking", icon: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png", glowColor: "#06b6d4", border: "rgba(6,182,212,0.6)", bg: "radial-gradient(ellipse at center,#0a1a1f,#040d10)", page: "link" },
              { id: "04", title: "CV Builder", subtitle: "Professional resume তৈরি করুন", icon: "https://cdn-icons-png.flaticon.com/512/909/909212.png", glowColor: "#f59e0b", border: "rgba(245,158,11,0.6)", bg: "radial-gradient(ellipse at center,#2d1a00,#1a0f00)", page: "cv" },
            ].map((tool, i) => (
              <AnimatedCard
                key={tool.id}
                index={i}
                onClick={() => setPage(tool.page)}
                style={{
                  background: tool.bg,
                  border: `1px solid ${tool.border}`,
                  borderRadius: 18,
                  padding: "28px 24px 24px",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  boxShadow: `0 0 30px ${tool.glowColor}55, inset 0 0 60px rgba(0,0,0,0.4)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  minHeight: 260,
                }}
              >
                <div style={{
                  position: "absolute", top: 14, left: 14,
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 8, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.5)",
                  letterSpacing: "0.05em"
                }}>{tool.id}</div>
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 40%, ${tool.glowColor}40 0%, transparent 70%)`, pointerEvents: "none" }} />
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 16, position: "relative", zIndex: 1 }}>
                  <img src={tool.icon} width="72" height="72" alt={tool.title} style={{ filter: `drop-shadow(0 0 16px ${tool.glowColor})`, objectFit: "contain" }} />
                </div>
                <div style={{ textAlign: "center", marginTop: 12, position: "relative", zIndex: 1 }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 800, color: "white" }}>{tool.title}</h3>
                  <p style={{ margin: "0 0 12px", color: "#6060a0", fontSize: 13 }}>{tool.subtitle}</p>
                  <div style={{ fontSize: 12, color: tool.glowColor, fontWeight: 600, opacity: 0.85 }}>Use Free Tool →</div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 32px", background: "rgba(12,12,20,0.6)", position: "relative", overflow: "hidden" }}>
        {/* Floating background particles */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} style={{
              position: "absolute",
              left: `${(i * 17 + 5) % 100}%`,
              bottom: 0,
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              borderRadius: "50%",
              background: i % 3 === 0 ? "#7c3aed" : i % 3 === 1 ? "#06b6d4" : "#22c55e",
              animation: `step-particle-drift ${12 + (i % 8)}s linear ${(i * 1.3) % 10}s infinite`,
            }} />
          ))}
        </div>

        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <FadeUp>
            <h2 style={{ fontSize: 38, fontWeight: 800, marginBottom: 12, color: "white" }}>
              How It <span className="gradient-text">Works</span>
            </h2>
            <p style={{ color: "#6060a0", marginBottom: 56, fontSize: 16 }}>মাত্র ৩টি সহজ ধাপে শুরু করুন</p>
          </FadeUp>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 32, position: "relative" }}>
            {steps.map((s, i) => (
              <FadeUp key={s.title} delay={i * 0.15}>
                <div className="step-card" style={{
                  position: "relative",
                  background: "linear-gradient(135deg, rgba(15,15,26,0.9), rgba(10,10,20,0.95))",
                  border: `1px solid ${s.glowColor}33`,
                  borderRadius: 20,
                  padding: "36px 24px 28px",
                  boxShadow: `0 0 32px ${s.glowColor}18`,
                }}>
                  {/* Connecting line (right side) */}
                  {i < steps.length - 1 && (
                    <div style={{
                      position: "absolute", top: 52, right: -16, width: 32, height: 2, zIndex: 2,
                    }} className="step-line-glow" />
                  )}

                  {/* Step number badge */}
                  <div style={{
                    position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                    background: `linear-gradient(135deg, ${s.glowColor}, ${s.glowColor}99)`,
                    color: "white", fontWeight: 900, fontSize: 13,
                    padding: "4px 16px", borderRadius: 100,
                    boxShadow: `0 0 14px ${s.glowColor}66`,
                    letterSpacing: 1,
                  }}>Step {s.n}</div>

                  {/* Icon with glow */}
                  <div className="step-icon-pulse" style={{ margin: "8px auto 20px", width: 72, height: 72, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img
                      src={s.imgUrl}
                      alt={s.title}
                      style={{
                        width: 64, height: 64,
                        filter: `drop-shadow(0 0 20px ${s.glowColor}) drop-shadow(0 0 8px ${s.glowColor}aa)`,
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  <h3 style={{ fontSize: 17, fontWeight: 700, color: "white", marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ color: "#6060a0", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section style={{ padding: "60px 32px", background: "rgba(12,12,20,0.6)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeUp>
            <h3 style={{ textAlign: "center", color: "white", fontSize: 28, fontWeight: 800, marginBottom: 40 }}>Powerful <span className="gradient-text">Integrations</span></h3>
          </FadeUp>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            {integrations.map((int, i) => (
              <div
                key={int.name}
                className="integration-chip integration-slide-in"
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  background: "rgba(15,15,26,0.8)",
                  border: `1px solid ${int.color}33`,
                  borderRadius: 12, padding: "12px 20px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  cursor: "default",
                  animationDelay: `${i * 0.07}s`,
                  ["--glow-color" as string]: `${int.color}99`,
                }}
              >
                <img
                  src={int.imgUrl}
                  alt={int.name}
                  style={{ width: 32, height: 32, objectFit: "contain", flexShrink: 0 }}
                  onError={e => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
                <span style={{ color: "white", fontWeight: 600, fontSize: 14 }}>{int.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        style={{ padding: "80px 32px" }}
        onMouseEnter={() => { if (reviewTimerRef.current) clearInterval(reviewTimerRef.current); }}
        onMouseLeave={() => startReviewTimer()}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeUp>
            <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 800, marginBottom: 48, color: "white" }}>What Our <span className="gradient-text">Users Say</span></h2>
          </FadeUp>

          {/* Carousel — overflow hidden clips the slide animation */}
          <div style={{ overflow: "hidden", borderRadius: 24 }}>
            <div
              key={reviewIndex}
              style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, animation: `${slideDir === "right" ? "reviewSlideRight" : "reviewSlideLeft"} 0.5s cubic-bezier(0.25,0.46,0.45,0.94) both` }}
            >
              {[-1, 0, 1].map(offset => {
                const idx = (reviewIndex + offset + reviews.length) % reviews.length;
                const r = reviews[idx];
                const isCenter = offset === 0;
                return (
                  <div
                    key={offset}
                    style={{
                      background: "linear-gradient(135deg, rgba(15,15,26,0.9) 0%, rgba(10,10,20,0.9) 100%)",
                      border: `1px solid ${isCenter ? "rgba(139,92,246,0.4)" : "rgba(139,92,246,0.1)"}`,
                      borderRadius: 18, padding: 28,
                      transform: `scale(${isCenter ? 1.05 : 0.95})`,
                      opacity: isCenter ? 1 : 0.6,
                      filter: isCenter ? "none" : "blur(1px)",
                      transition: "transform 0.5s ease, opacity 0.5s ease, filter 0.5s ease",
                      boxShadow: isCenter ? "0 0 32px rgba(139,92,246,0.18)" : "none",
                    }}
                  >
                    <div style={{ color: "#f59e0b", fontSize: 16, marginBottom: 14 }}>{"★".repeat(r.stars)}</div>
                    <p style={{ color: "#a0a0c0", fontSize: 14, lineHeight: 1.7, margin: "0 0 20px", minHeight: 80 }}>"{r.text}"</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 42, height: 42, borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white", fontSize: 16, flexShrink: 0 }}>{r.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 700, color: "white", fontSize: 14 }}>{r.name}</div>
                        <div style={{ color: "#6060a0", fontSize: 12 }}>{r.role}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dot indicators */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 36 }}>
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setSlideDir(i > reviewIndex ? "right" : "left");
                  setReviewIndex(i);
                  startReviewTimer();
                }}
                style={{
                  width: i === reviewIndex ? 28 : 8, height: 8,
                  borderRadius: 4, border: "none", cursor: "pointer",
                  background: i === reviewIndex ? "linear-gradient(90deg,#7c3aed,#06b6d4)" : "rgba(139,92,246,0.25)",
                  transition: "all 0.35s ease", padding: 0,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <div id="pricing">
        <VelqoPricing />
      </div>

      {/* CTA */}
      <style>{`
        @keyframes reviewSlideRight {
          from { transform: translateX(80px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes reviewSlideLeft {
          from { transform: translateX(-80px); opacity: 0; }
          to   { transform: translateX(0);     opacity: 1; }
        }
        @keyframes ctaPulse {
          0%   { box-shadow: 0 0 30px rgba(124,58,237,0.5), 0 0 0 0 rgba(124,58,237,0.4); }
          50%  { box-shadow: 0 0 50px rgba(124,58,237,0.8), 0 0 22px 10px rgba(124,58,237,0.15); }
          100% { box-shadow: 0 0 30px rgba(124,58,237,0.5), 0 0 0 0 rgba(124,58,237,0); }
        }
        @keyframes ctaFloat1 { 0%,100%{transform:translateY(0) translateX(0) scale(1);opacity:0.5} 33%{transform:translateY(-40px) translateX(12px) scale(1.1);opacity:0.8} 66%{transform:translateY(-20px) translateX(-8px) scale(0.9);opacity:0.4} }
        @keyframes ctaFloat2 { 0%,100%{transform:translateY(0) translateX(0) scale(0.9);opacity:0.3} 40%{transform:translateY(-55px) translateX(-14px) scale(1.2);opacity:0.7} 75%{transform:translateY(-25px) translateX(18px) scale(1);opacity:0.5} }
        @keyframes ctaFloat3 { 0%,100%{transform:translateY(0) scale(1);opacity:0.4} 50%{transform:translateY(-35px) translateX(6px) scale(1.15);opacity:0.75} }
        .cta-pulse-btn { animation: ctaPulse 2.2s ease-in-out infinite; }
        .cta-pulse-btn:hover { transform: scale(1.05); transition: transform 0.18s; }
      `}</style>
      <section ref={ctaRef} style={{ padding: "80px 32px", background: "linear-gradient(135deg, rgba(109,40,217,0.2) 0%, rgba(79,70,229,0.15) 50%, rgba(0,212,255,0.08) 100%)", borderTop: "1px solid rgba(139,92,246,0.2)", position: "relative", overflow: "hidden" }}>
        {/* Floating particles */}
        {[
          { w:6, h:6, left:"8%",  top:"20%", color:"rgba(139,92,246,0.6)",  anim:"ctaFloat1 5.2s ease-in-out infinite" },
          { w:4, h:4, left:"18%", top:"65%", color:"rgba(99,102,241,0.5)",  anim:"ctaFloat2 6.8s ease-in-out infinite 0.5s" },
          { w:8, h:8, left:"28%", top:"40%", color:"rgba(167,139,250,0.35)",anim:"ctaFloat3 4.5s ease-in-out infinite 1s" },
          { w:5, h:5, left:"72%", top:"25%", color:"rgba(124,58,237,0.55)", anim:"ctaFloat2 5.8s ease-in-out infinite 0.3s" },
          { w:7, h:7, left:"82%", top:"60%", color:"rgba(79,70,229,0.45)",  anim:"ctaFloat1 7.1s ease-in-out infinite 1.2s" },
          { w:4, h:4, left:"90%", top:"35%", color:"rgba(139,92,246,0.4)",  anim:"ctaFloat3 5.5s ease-in-out infinite 0.8s" },
          { w:6, h:6, left:"55%", top:"75%", color:"rgba(167,139,250,0.5)", anim:"ctaFloat1 6.3s ease-in-out infinite 2s" },
          { w:3, h:3, left:"42%", top:"15%", color:"rgba(99,102,241,0.6)",  anim:"ctaFloat2 4.9s ease-in-out infinite 1.5s" },
        ].map((p, i) => (
          <div key={i} style={{ position:"absolute", left:p.left, top:p.top, width:p.w, height:p.h, borderRadius:"50%", background:p.color, animation:p.anim, pointerEvents:"none" }} />
        ))}
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: 40, fontWeight: 900, color: "white", marginBottom: 16 }}>Ready to <span className="gradient-text">Automate</span> and Grow Your Business?</h2>
          <p style={{ color: "#8080b0", marginBottom: 36, fontSize: 16 }}>
            Join <span style={{ color: "#a78bfa", fontWeight: 700 }}>{ctaCount.toLocaleString()}+</span> businesses using AI automation to save time and grow faster.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/register")}
              className="cta-pulse-btn"
              style={{ background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)", border: "none", color: "white", padding: "14px 32px", borderRadius: 10, cursor: "pointer", fontSize: 16, fontWeight: 700 }}
            >
              Get Started Free →
            </button>
            <button
              onClick={() => setShowDemoModal(true)}
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(139,92,246,0.35)", color: "white", padding: "14px 28px", borderRadius: 10, cursor: "pointer", fontSize: 16, fontWeight: 600, backdropFilter: "blur(8px)", transition: "background 0.2s" }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = "rgba(139,92,246,0.15)"}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"}
            >
              Watch Demo ▶️
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#060609", padding: "48px 32px 24px", borderTop: "1px solid rgba(139,92,246,0.1)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <img src={logoImg} alt="Velqo AI 2.0" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
                <span style={{ fontWeight: 800, fontSize: 18, color: "white" }}>Velqo AI 2.0</span>
              </div>
              <p style={{ color: "#4040a0", fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>AI-powered automation for Facebook, WhatsApp, Instagram and more.</p>
              <div style={{ display: "flex", gap: 12 }}>
                {[
                  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61590102852634", color: "#1877F2", icon: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" },
                  { label: "Instagram", href: "https://www.instagram.com/velqo.ai_2.0?utm_source=qr&igsh=MWF3NzhnMjJucnAybQ==", color: "#E1306C", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" },
                  { label: "YouTube", href: "https://youtube.com/@velqoai?si=LrRl1GoJ-Ib7qdev", color: "#FF0000", icon: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg" },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
                    style={{ width: 34, height: 34, borderRadius: "50%", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", textDecoration: "none" }}>
                    <img src={s.icon} alt={s.label} style={{ width: 18, height: 18, objectFit: "contain" }} />
                  </a>
                ))}
              </div>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
              { title: "Resources", links: ["Documentation", "Tutorials", "Help Center", "API Docs"] },
              { title: "Company", links: ["About Us", "Blog", "Careers", "Contact", "Privacy Policy"] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontWeight: 700, color: "white", marginBottom: 16, fontSize: 14 }}>{col.title}</div>
                {col.links.map(l => (
                  <div key={l} style={{ color: "#4040a0", fontSize: 13, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = "#8080c0")}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = "#4040a0")}
                  >{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(139,92,246,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ color: "#3030a0", fontSize: 12 }}>© 2026 Velqo AI 2.0. All rights reserved.</span>
            <a href="https://wa.me/8801700000000" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: 7, background: "rgba(37,211,102,0.1)", border: "1px solid rgba(37,211,102,0.25)", color: "#25D366", padding: "7px 16px", borderRadius: 20, textDecoration: "none", fontSize: 12, fontWeight: 700 }}>
              💬 Chat on WhatsApp
            </a>
            <span style={{ color: "#3030a0", fontSize: 12 }}>Made with ❤️ in Bangladesh 🇧🇩</span>
          </div>
        </div>
      </footer>

      <FloatingChatbot />

    </div>
  );
}

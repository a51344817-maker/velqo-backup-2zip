import { useState, useEffect, useRef, useCallback } from "react";
import robotImg from "../assets/velqo-robot.jpeg";

const bubbleTexts = [
  "Hi! How can I help?",
  "Ask me anything!",
  "I'm here 24/7",
  "Try me for free!",
];

const presetReplies: Record<string, string> = {
  "hello": "হ্যালো! আমি Velqo AI 2.0-এর ভার্চুয়াল অ্যাসিস্ট্যান্ট। আপনাকে কীভাবে সাহায্য করতে পারি?",
  "pricing": "আমাদের প্ল্যান: Starter ৳999/মাস, Pro ৳2,999/মাস, Business ৳5,999/মাস। আরো জানতে মূল্য পৃষ্ঠা দেখুন।",
  "whatsapp": "Velqo AI 2.0-এর WhatsApp অটোমেশন দিয়ে অটো-রিপ্লাই, কীওয়ার্ড রিপ্লাই এবং AI chatbot সেটআপ করুন।",
  "features": "আমাদের ফিচার: WhatsApp Auto, Facebook Auto, Instagram Auto, AI Chatbot, Banner Designer, Order Management, AI Auditor।",
};

function getReply(msg: string): string {
  const lower = msg.toLowerCase();
  for (const key of Object.keys(presetReplies)) {
    if (lower.includes(key)) return presetReplies[key];
  }
  return "আপনার প্রশ্নের জন্য ধন্যবাদ! আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে। অথবা pricing, whatsapp, বা features সম্পর্কে জিজ্ঞেস করুন।";
}

const BTN_SIZE = 60;
const EDGE_PAD = 10;

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function loadPos(): { x: number; y: number } | null {
  try {
    const s = localStorage.getItem("chatbot-pos");
    if (s) return JSON.parse(s);
  } catch {}
  return null;
}

function savePos(x: number, y: number) {
  try { localStorage.setItem("chatbot-pos", JSON.stringify({ x, y })); } catch {}
}

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [bubbleIndex, setBubbleIndex] = useState(0);
  const [messages, setMessages] = useState<{ from: "bot" | "user"; text: string }[]>([
    { from: "bot", text: "হ্যালো! আমি Velqo AI 2.0 Assistant। আপনাকে কীভাবে সাহায্য করতে পারি? 🤖" }
  ]);
  const [input, setInput] = useState("");

  // Position state — bottom-right by default, restored from localStorage
  const [pos, setPos] = useState<{ x: number; y: number }>(() => {
    const saved = loadPos();
    if (saved) return saved;
    return {
      x: window.innerWidth - BTN_SIZE - 24,
      y: window.innerHeight - BTN_SIZE - 24,
    };
  });

  const dragRef = useRef({
    dragging: false,
    didMove: false,
    startX: 0,
    startY: 0,
    startBtnX: 0,
    startBtnY: 0,
  });
  const posRef = useRef(pos);
  posRef.current = pos;

  // Clamp position to viewport on resize
  useEffect(() => {
    const onResize = () => {
      setPos(p => ({
        x: clamp(p.x, EDGE_PAD, window.innerWidth - BTN_SIZE - EDGE_PAD),
        y: clamp(p.y, EDGE_PAD, window.innerHeight - BTN_SIZE - EDGE_PAD),
      }));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Bubble text cycle
  useEffect(() => {
    const iv = setInterval(() => setBubbleIndex(i => (i + 1) % bubbleTexts.length), 2500);
    return () => clearInterval(iv);
  }, []);

  // ── Mouse drag ────────────────────────────────────────────────────────────
  const onMouseMove = useCallback((e: MouseEvent) => {
    const d = dragRef.current;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.didMove && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) d.didMove = true;
    if (!d.didMove) return;
    const nx = clamp(d.startBtnX + dx, EDGE_PAD, window.innerWidth - BTN_SIZE - EDGE_PAD);
    const ny = clamp(d.startBtnY + dy, EDGE_PAD, window.innerHeight - BTN_SIZE - EDGE_PAD);
    setPos({ x: nx, y: ny });
  }, []);

  const onMouseUp = useCallback(() => {
    dragRef.current.dragging = false;
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
    savePos(posRef.current.x, posRef.current.y);
  }, [onMouseMove]);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const d = dragRef.current;
    d.dragging = true;
    d.didMove = false;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.startBtnX = posRef.current.x;
    d.startBtnY = posRef.current.y;
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  }, [onMouseMove, onMouseUp]);

  // ── Touch drag ────────────────────────────────────────────────────────────
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    const d = dragRef.current;
    d.dragging = true;
    d.didMove = false;
    d.startX = t.clientX;
    d.startY = t.clientY;
    d.startBtnX = posRef.current.x;
    d.startBtnY = posRef.current.y;
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    const t = e.touches[0];
    const d = dragRef.current;
    const dx = t.clientX - d.startX;
    const dy = t.clientY - d.startY;
    if (!d.didMove && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) d.didMove = true;
    const nx = clamp(d.startBtnX + dx, EDGE_PAD, window.innerWidth - BTN_SIZE - EDGE_PAD);
    const ny = clamp(d.startBtnY + dy, EDGE_PAD, window.innerHeight - BTN_SIZE - EDGE_PAD);
    setPos({ x: nx, y: ny });
  }, []);

  const onTouchEnd = useCallback(() => {
    dragRef.current.dragging = false;
    savePos(posRef.current.x, posRef.current.y);
  }, []);

  // Click — only opens/closes if not a drag
  const onClick = useCallback(() => {
    if (!dragRef.current.didMove) {
      setOpen(o => !o);
    }
    dragRef.current.didMove = false;
  }, []);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(m => [...m, { from: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages(m => [...m, { from: "bot", text: getReply(userMsg) }]);
    }, 600);
  };

  // Chat window position — opens above/left of button depending on available space
  const chatW = 340;
  const chatH = 420;
  const chatLeft = clamp(pos.x - chatW + BTN_SIZE, EDGE_PAD, window.innerWidth - chatW - EDGE_PAD);
  const chatTop = pos.y - chatH - 12 < EDGE_PAD
    ? pos.y + BTN_SIZE + 12   // open below if not enough room above
    : pos.y - chatH - 12;

  return (
    <>
      <style>{`
        @keyframes purplePulseRing {
          0%   { transform: scale(1);    opacity: 0.8; }
          70%  { transform: scale(1.55); opacity: 0;   }
          100% { transform: scale(1.55); opacity: 0;   }
        }
        @keyframes bubbleFade {
          0%   { opacity: 0; transform: translateY(6px);  }
          15%  { opacity: 1; transform: translateY(0);    }
          80%  { opacity: 1; transform: translateY(0);    }
          100% { opacity: 0; transform: translateY(-6px); }
        }
      `}</style>

      {/* ── Chat window ── */}
      {open && (
        <div style={{
          position: "fixed",
          left: chatLeft,
          top: chatTop,
          width: chatW,
          zIndex: 9998,
          background: "linear-gradient(135deg, #0f0f1a 0%, #0a0a0f 100%)",
          border: "1px solid rgba(139,92,246,0.4)",
          borderRadius: 20,
          boxShadow: "0 0 40px rgba(139,92,246,0.3), 0 20px 60px rgba(0,0,0,0.8)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          pointerEvents: "all",
        }}>
          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%)",
            padding: "16px 20px",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <img src={robotImg} alt="bot" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
            <div>
              <div style={{ fontWeight: 700, color: "white", fontSize: 15 }}>Velqo AI 2.0 Assistant</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
                Online
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", color: "white", fontSize: 22, cursor: "pointer", opacity: 0.7, lineHeight: 1 }}>×</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, maxHeight: 260, overflowY: "auto", padding: "16px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "80%", padding: "10px 14px",
                  borderRadius: m.from === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: m.from === "user"
                    ? "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)"
                    : "rgba(255,255,255,0.06)",
                  border: m.from === "bot" ? "1px solid rgba(139,92,246,0.2)" : "none",
                  color: "white", fontSize: 13, lineHeight: 1.5,
                }}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: "12px 14px", borderTop: "1px solid rgba(139,92,246,0.15)", display: "flex", gap: 8 }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="মেসেজ লিখুন..."
              style={{
                flex: 1, background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(139,92,246,0.25)",
                borderRadius: 10, padding: "10px 14px",
                color: "white", fontSize: 13, outline: "none",
              }}
            />
            <button onClick={send} style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
              border: "none", borderRadius: 10, width: 42, height: 42, cursor: "pointer",
              color: "white", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>➤</button>
          </div>
        </div>
      )}

      {/* ── Draggable button ── */}
      <div
        style={{
          position: "fixed",
          left: pos.x,
          top: pos.y,
          width: BTN_SIZE,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          userSelect: "none",
          cursor: dragRef.current.dragging ? "grabbing" : "grab",
        }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={onClick}
      >
        {/* Speech bubble */}
        {!open && (
          <div
            key={bubbleIndex}
            style={{
              background: "white",
              color: "#4f46e5",
              fontWeight: 700,
              fontSize: 12,
              padding: "7px 12px",
              borderRadius: 20,
              boxShadow: "0 4px 20px rgba(139,92,246,0.35)",
              whiteSpace: "nowrap",
              position: "relative",
              animation: "bubbleFade 2.5s ease forwards",
              pointerEvents: "none",
            }}
          >
            {bubbleTexts[bubbleIndex]}
            <span style={{
              position: "absolute", bottom: -7, left: "50%", transform: "translateX(-50%)",
              width: 0, height: 0,
              borderLeft: "7px solid transparent",
              borderRight: "7px solid transparent",
              borderTop: "7px solid white",
            }} />
          </div>
        )}

        {/* Button with pulse rings */}
        <div style={{ position: "relative", width: BTN_SIZE, height: BTN_SIZE }}>
          <span style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            border: "3px solid rgba(139,92,246,0.9)",
            animation: "purplePulseRing 1.8s ease-out infinite",
            pointerEvents: "none",
          }} />
          <span style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            border: "3px solid rgba(139,92,246,0.9)",
            animation: "purplePulseRing 1.8s ease-out infinite 0.6s",
            pointerEvents: "none",
          }} />
          <div style={{
            width: BTN_SIZE, height: BTN_SIZE,
            borderRadius: "50%",
            border: "2px solid rgba(139,92,246,0.6)",
            background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
            overflow: "hidden",
            boxShadow: "0 0 25px rgba(139,92,246,0.6), 0 0 50px rgba(139,92,246,0.2)",
            position: "relative", zIndex: 1,
          }}>
            <img src={robotImg} alt="chat" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
          </div>
        </div>
      </div>
    </>
  );
}

import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  bg:      "#0a0a0f",
  bgSec:   "#0f0f1a",
  bgTer:   "#13131f",
  border:  "rgba(255,255,255,0.08)",
  borderMd:"rgba(255,255,255,0.13)",
  borderHi:"rgba(255,255,255,0.22)",
  text:    "#e2e8f0",
  textSec: "#64748b",
  green:   "#22c55e",  greenBg: "rgba(34,197,94,0.12)",   greenBorder: "rgba(34,197,94,0.28)",
  blue:    "#38bdf8",  blueBg:  "rgba(56,189,248,0.12)",  blueBorder:  "rgba(56,189,248,0.28)",
  amber:   "#f59e0b",  amberBg: "rgba(245,158,11,0.12)",  amberBorder: "rgba(245,158,11,0.28)",
  red:     "#ef4444",  redBg:   "rgba(239,68,68,0.12)",   redBorder:   "rgba(239,68,68,0.28)",
  gray:    "#94a3b8",  grayBg:  "rgba(148,163,184,0.08)", grayBorder:  "rgba(148,163,184,0.18)",
  radius:  "10px",
  radiusLg:"14px",
  font:    "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

function injectStyles() {
  if (document.getElementById("cod-wf-styles")) return;
  const s = document.createElement("style");
  s.id = "cod-wf-styles";
  s.textContent = `
    @keyframes cod-fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
    @keyframes cod-popIn  { 0%{transform:scale(0.7);opacity:0} 80%{transform:scale(1.08)} 100%{transform:scale(1);opacity:1} }
    @keyframes cod-stageDrift { 0%,100%{transform:rotateX(56deg) rotateZ(0deg)} 50%{transform:rotateX(54deg) rotateZ(1.2deg)} }
    @keyframes cod-nodeFloat  { 0%,100%{transform:translateZ(0px) translateY(0px)} 50%{transform:translateZ(14px) translateY(-3px)} }
    @keyframes cod-nodeOff    { 0%,100%{transform:translateZ(0px)} 50%{transform:translateZ(3px)} }
    @keyframes cod-ringSpin   { from{transform:translateZ(1px) rotate(0deg)} to{transform:translateZ(1px) rotate(360deg)} }
    @keyframes cod-ringSpinR  { from{transform:translateZ(-1px) rotate(360deg)} to{transform:translateZ(-1px) rotate(0deg)} }
    @keyframes cod-beamGlow   { 0%,100%{opacity:0.55} 50%{opacity:1} }
    @keyframes cod-gridScroll { from{background-position:0 0} to{background-position:0 40px} }
    @keyframes cod-labelBob   { 0%,100%{transform:translate(-50%,0) rotateX(-58deg) translateY(0px)} 50%{transform:translate(-50%,0) rotateX(-58deg) translateY(-2px)} }
    @keyframes cod-particle   { 0%{offset-distance:0%;opacity:0} 8%{opacity:1} 92%{opacity:1} 100%{offset-distance:100%;opacity:0} }
    .cod-tab:hover { color:${C.blue}!important; }
    .cod-pipe-body:hover { border-color:${C.borderHi}!important; transform:translateX(2px); }
    .cod-courier:hover { border-color:${C.blue}!important; }
    .cod-save:hover { opacity:0.85; }
    .cod-tog { position:relative;width:44px;height:24px;border-radius:12px;border:none;cursor:pointer;transition:background 0.25s;flex-shrink:0; }
    .cod-tog .knob { position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left 0.25s cubic-bezier(.34,1.56,.64,1); }
    .cod-tog.on .knob { left:23px; }
    .cod-node-anchor { position:absolute;left:0;top:0;transform-style:preserve-3d;animation:cod-nodeOff 3.6s ease-in-out infinite; }
    .cod-node-anchor.on { animation:cod-nodeFloat 3.6s ease-in-out infinite; }
    .cod-node-ring  { position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:50%;border:1.5px dashed rgba(255,255,255,0.22);transform:translateZ(1px); }
    .cod-node-anchor.on .cod-node-ring  { animation:cod-ringSpin 6s linear infinite;border-color:currentColor;opacity:0.55; }
    .cod-node-ring2 { position:absolute;left:-36px;top:-36px;width:72px;height:72px;border-radius:50%;border:1px solid rgba(255,255,255,0.10);transform:translateZ(-1px); }
    .cod-node-anchor.on .cod-node-ring2 { animation:cod-ringSpinR 9s linear infinite; }
    .cod-node-glow  { position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:50%;transform:translateZ(-3px);filter:blur(10px);opacity:0;transition:opacity 0.4s; }
    .cod-node-anchor.on .cod-node-glow  { opacity:0.85;animation:cod-beamGlow 2.4s ease-in-out infinite; }
    .cod-node-label { position:absolute;left:0;top:30px;transform:translate(-50%,0) rotateX(-58deg);transform-style:preserve-3d;white-space:nowrap;text-align:center;pointer-events:none; }
    .cod-node-anchor.on .cod-node-label { animation:cod-labelBob 3.6s ease-in-out infinite; }
    .cod-beam-particle { position:absolute;top:-2px;left:0;width:7px;height:7px;border-radius:50%;background:#fff; }
    .cod-bar { flex:1;border-radius:4px 4px 0 0;transition:height 0.5s ease; }
  `;
  document.head.appendChild(s);
}

const ICONS: Record<string, string> = {
  pipeline:"🔀", orders:"📋", courier:"🚚", sms_wa:"💬", analytics:"📊", settings:"⚙️",
  plug:"🔌", shield:"🛡️", phone:"📞", message:"💬", whatsapp:"📱", truck:"🚚", chart:"📊",
  alert:"⚠️", check:"✓", trophy:"🏆", save:"💾",
};

const TABS = [
  { k:"pipeline", l:"Pipeline",   icon:"pipeline" },
  { k:"orders",   l:"Orders",     icon:"orders" },
  { k:"courier",  l:"Courier",    icon:"courier" },
  { k:"sms_wa",   l:"SMS / WA",   icon:"sms_wa" },
  { k:"analytics",l:"Analytics",  icon:"analytics" },
  { k:"settings", l:"Settings",   icon:"settings" },
];

const ORDERS_DATA = [
  { id:"#ORD-1021", name:"রফিক আহমেদ",  phone:"01712-XXXXXX", amount:"৳৮৫০",   status:"confirmed", courier:"booked",  fake:false, time:"২ মিনিট আগে" },
  { id:"#ORD-1022", name:"সারা বেগম",   phone:"01815-XXXXXX", amount:"৳১,৫০০",  status:"confirmed", courier:"booked",  fake:false, time:"১৫ মিনিট আগে" },
  { id:"#ORD-1023", name:"করিম মিয়া",  phone:"01911-XXXXXX", amount:"৳৬৫০",   status:"cancelled", courier:"none",    fake:false, time:"৩০ মিনিট আগে" },
  { id:"#ORD-1024", name:"মনা ইসলাম",  phone:"01612-XXXXXX", amount:"৳২,২০০",  status:"no_answer", courier:"pending", fake:false, time:"১ ঘণ্টা আগে" },
  { id:"#ORD-1025", name:"আলী হোসেন",  phone:"01753-XXXXXX", amount:"৳৯০০",   status:"confirmed", courier:"booked",  fake:false, time:"২ ঘণ্টা আগে" },
  { id:"#ORD-1026", name:"রিয়া খানম",  phone:"01612-XXXXXX", amount:"৳১,১০০",  status:"pending",   courier:"none",    fake:true,  time:"৩ ঘণ্টা আগে" },
];

const COURIERS = [
  { id:"pathao",    name:"Pathao",    emoji:"🔴", desc:"Fast & reliable" },
  { id:"steadfast", name:"Steadfast", emoji:"🟢", desc:"Low cost COD" },
  { id:"redx",      name:"RedX",      emoji:"📦", desc:"Same day delivery" },
  { id:"sundarban", name:"Sundarban", emoji:"🔵", desc:"Nationwide coverage" },
];

const STATUS_META: Record<string, {color:string, bg:string, label:string}> = {
  confirmed: { color:C.green, bg:C.greenBg, label:"✓ Confirmed" },
  cancelled:  { color:C.red,   bg:C.redBg,   label:"✗ Cancelled" },
  no_answer:  { color:C.amber, bg:C.amberBg, label:"↻ No Answer" },
  pending:    { color:C.blue,  bg:C.blueBg,  label:"⏳ Pending" },
};

const COURIER_META: Record<string, {color:string, bg:string, label:string}> = {
  booked:  { color:C.green, bg:C.greenBg, label:"Booked" },
  pending: { color:C.amber, bg:C.amberBg, label:"Pending" },
  none:    { color:C.gray,  bg:C.grayBg,  label:"—" },
};

function Toggle({ on, onChange }: { on:boolean; onChange:()=>void }) {
  return (
    <button
      className={`cod-tog${on?" on":""}`}
      style={{ background: on ? C.green : "rgba(255,255,255,0.12)" }}
      onClick={onChange}
      aria-label={on ? "বন্ধ" : "চালু"}
    >
      <div className="knob" />
    </button>
  );
}

function Badge({ color, bg, border, children }: { color:string; bg:string; border:string; children:React.ReactNode }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:4, padding:"2px 8px",
      borderRadius:20, fontSize:11, fontWeight:500, color, background:bg, border:`1px solid ${border}` }}>
      {children}
    </span>
  );
}

function Card({ children, style }: { children:React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{ background:C.bgSec, border:`1px solid ${C.border}`, borderRadius:C.radiusLg,
      padding:"14px 16px", marginBottom:12, ...style }}>
      {children}
    </div>
  );
}

// ── 3D Pipeline Scene ────────────────────────────────────────────────────────
function Scene3D({ steps }: { steps: { label:string; color:string; on:boolean; onToggle:()=>void }[] }) {
  const n = steps.length;
  const radiusX = 134, radiusY = 72;
  const startAngle = -168, endAngle = -12;
  const pts = steps.map((_,i) => {
    const t = n > 1 ? i/(n-1) : 0;
    const ang = (startAngle + t*(endAngle-startAngle)) * Math.PI/180;
    return { x: Math.cos(ang)*radiusX, y: Math.sin(ang)*radiusY };
  });

  return (
    <div style={{ position:"relative", height:248, margin:"2px 0 4px", perspective:760,
      perspectiveOrigin:"50% 26%", overflow:"hidden", borderRadius:C.radius,
      background:`radial-gradient(ellipse 90% 70% at 50% 18%, rgba(34,197,94,0.16), transparent 60%),
        linear-gradient(180deg, #0a0f14 0%, #0d1420 55%, #0a1018 100%)` }}>

      {/* Stars */}
      <div style={{ position:"absolute", inset:0, opacity:0.8, pointerEvents:"none",
        backgroundImage:`radial-gradient(1px 1px at 12% 22%, rgba(255,255,255,0.55) 50%, transparent 51%),
          radial-gradient(1.5px 1.5px at 64% 10%, rgba(255,255,255,0.5) 50%, transparent 51%),
          radial-gradient(1px 1px at 78% 24%, rgba(255,255,255,0.35) 50%, transparent 51%),
          radial-gradient(1px 1px at 8% 8%, rgba(255,255,255,0.3) 50%, transparent 51%)` }} />

      {/* HUD */}
      <div style={{ position:"absolute", top:9, left:11, right:11, display:"flex",
        alignItems:"center", justifyContent:"space-between", zIndex:5, pointerEvents:"none" }}>
        {[`● LIVE PIPELINE`, `${steps.filter(s=>s.on).length}/${n} ACTIVE`].map(txt=>(
          <div key={txt} style={{ fontSize:10, fontWeight:600, color:"rgba(255,255,255,0.85)",
            background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.14)",
            borderRadius:20, padding:"3px 9px", display:"flex", alignItems:"center", gap:5,
            backdropFilter:"blur(4px)" }}>
            {txt.startsWith("●") && (
              <span style={{ width:6, height:6, borderRadius:"50%", background:C.green,
                boxShadow:`0 0 6px ${C.green}`, animation:"cod-beamGlow 1.4s ease-in-out infinite",
                display:"inline-block" }} />
            )}
            {txt.replace("● ","")}
          </div>
        ))}
      </div>

      {/* 3D Stage */}
      <div style={{ position:"absolute", left:"50%", top:"64%", width:440, height:440,
        marginLeft:-220, marginTop:-220, transformStyle:"preserve-3d",
        transform:"rotateX(58deg) rotateZ(0deg)", animation:"cod-stageDrift 9s ease-in-out infinite" }}>

        {/* Floor grid */}
        <div style={{ position:"absolute", inset:0, borderRadius:"50%",
          backgroundImage:`repeating-linear-gradient(0deg, rgba(56,189,248,0.16) 0 1px, transparent 1px 40px),
            repeating-linear-gradient(90deg, rgba(56,189,248,0.16) 0 1px, transparent 1px 40px)`,
          backgroundColor:"rgba(15,23,42,0.35)",
          WebkitMaskImage:"radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 55%, transparent 78%)",
          maskImage:"radial-gradient(circle at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 55%, transparent 78%)",
          animation:"cod-gridScroll 3.5s linear infinite" }} />

        {/* Track container */}
        <div style={{ position:"absolute", left:"50%", top:"50%", transformStyle:"preserve-3d" }}>

          {/* Beams */}
          {pts.slice(0,-1).map((a,i) => {
            const b = pts[i+1];
            const dx = b.x-a.x, dy = b.y-a.y;
            const len = Math.sqrt(dx*dx+dy*dy);
            const ang = Math.atan2(dy,dx)*180/Math.PI;
            const live = steps[i].on && steps[i+1].on;
            const col = steps[i].color;
            return (
              <div key={i} style={{ position:"absolute", left:a.x, top:a.y-2, height:4,
                width:len, borderRadius:3, transformOrigin:"left center", color:col,
                transform:`rotate(${ang}deg) translateZ(2px)` }}>
                <div style={{ position:"absolute", inset:0, borderRadius:3,
                  background: live ? `linear-gradient(90deg, ${col}, rgba(255,255,255,0.9))` : "rgba(255,255,255,0.08)",
                  boxShadow: live ? `0 0 10px ${col}, 0 0 22px ${col}` : "none",
                  animation: live ? "cod-beamGlow 1.6s ease-in-out infinite" : "none" }} />
                {live && [0,1].map(j=>(
                  <div key={j} className="cod-beam-particle"
                    style={{ boxShadow:`0 0 8px 2px ${col}`,
                      offsetPath:`path('M0,2 L${len},2')`,
                      animation:`cod-particle ${(1.3+(i%3)*0.25).toFixed(2)}s ${(i*0.18+j*0.7).toFixed(2)}s linear infinite` } as React.CSSProperties} />
                ))}
              </div>
            );
          })}

          {/* Nodes */}
          {steps.map((s,i) => {
            const p = pts[i];
            return (
              <div key={i} style={{ position:"absolute", left:"50%", top:"50%", width:0, height:0,
                transformStyle:"preserve-3d", transform:`translate3d(${p.x}px,${p.y}px,0)` }}>
                <div className={`cod-node-anchor${s.on?" on":""}`}
                  style={{ color:s.color, animationDelay:`${(i*0.18).toFixed(2)}s`,
                    cursor: s.onToggle ? "pointer" : "default" } as React.CSSProperties}
                  onClick={s.onToggle}>
                  <div style={{ position:"absolute", left:-20, top:16, width:40, height:12,
                    borderRadius:"50%", background:"rgba(0,0,0,0.55)", filter:"blur(3px)",
                    transform:"translateZ(-22px) scale(0.9)" }} />
                  <div className="cod-node-glow" style={{ background:s.color }} />
                  <div className="cod-node-ring2" />
                  <div className="cod-node-ring" />
                  {/* Cube */}
                  <div style={{ position:"absolute", left:-21, top:-21, width:42, height:42, transformStyle:"preserve-3d" }}>
                    {/* Front face */}
                    <div style={{ position:"absolute", left:0, right:0, top:18, bottom:-18,
                      borderRadius:"0 0 11px 11px", backfaceVisibility:"hidden",
                      border:"1px solid rgba(255,255,255,0.16)", filter:"brightness(0.62)",
                      background:s.on ? s.color : "rgba(255,255,255,0.06)",
                      transform:"rotateX(-90deg)", transformOrigin:"top center" }} />
                    {/* Side face */}
                    <div style={{ position:"absolute", left:18, right:-18, top:0, bottom:0,
                      borderRadius:"0 11px 11px 0", backfaceVisibility:"hidden",
                      border:"1px solid rgba(255,255,255,0.16)", filter:"brightness(0.4)",
                      background:s.on ? s.color : "rgba(255,255,255,0.06)",
                      transform:"rotateY(90deg)", transformOrigin:"left center" }} />
                    {/* Top face */}
                    <div style={{ position:"absolute", inset:0, borderRadius:11,
                      backfaceVisibility:"hidden", border:"1px solid rgba(255,255,255,0.16)",
                      display:"flex", alignItems:"center", justifyContent:"center", fontSize:16,
                      transform:"translateZ(18px)",
                      background:s.on ? `linear-gradient(145deg,${s.color}ee,${s.color}aa)` : "rgba(255,255,255,0.08)",
                      color:s.on ? "#fff" : "rgba(255,255,255,0.55)",
                      boxShadow:s.on ? `0 0 18px ${s.color}88, inset 0 1px 0 rgba(255,255,255,0.35)` : "inset 0 1px 0 rgba(255,255,255,0.08)" }}>
                      {ICONS[["plug","shield","phone","message","whatsapp","truck","chart"][i] ?? "plug"] || "●"}
                    </div>
                  </div>
                  {/* Label */}
                  <div className="cod-node-label">
                    <span style={{ fontSize:8.5, fontWeight:600, color:"rgba(255,255,255,0.92)",
                      textShadow:"0 1px 5px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.7)" }}>
                      <span style={{ display:"inline-block", width:5, height:5, borderRadius:"50%",
                        marginRight:4, verticalAlign:"middle", background:s.on ? s.color : "rgba(255,255,255,0.3)",
                        boxShadow:s.on ? `0 0 6px ${s.color}` : "none" }} />
                      {s.label}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function CODWorkflow({ onBack }: { onBack?: () => void }) {
  useEffect(() => { injectStyles(); }, []);

  const [tab, setTab] = useState("pipeline");
  const [callOn,    setCallOn]    = useState(false);
  const [smsOn,     setSmsOn]     = useState(true);
  const [waOn,      setWaOn]      = useState(true);
  const [fakeOn,    setFakeOn]    = useState(true);
  const [courierOn, setCourierOn] = useState(false);
  const [selCourier,setSelCourier]= useState("pathao");
  const [sources,   setSources]   = useState([
    { id:"facebook",    name:"Facebook",    color:"#1877f2", on:true  },
    { id:"instagram",   name:"Instagram",   color:"#e1306c", on:false },
    { id:"woocommerce", name:"WooCommerce", color:"#7f54b3", on:false },
    { id:"shopify",     name:"Shopify",     color:"#96bf48", on:false },
  ]);
  const [voice, setVoice]   = useState("bangla_female");
  const [retry, setRetry]   = useState("2");
  const [delay, setDelay]   = useState("5");
  const [smsMsg, setSmsMsg] = useState("আপনার {amount} অর্ডার confirm করতে: {link}");
  const [waMsg,  setWaMsg]  = useState("✅ আপনার {amount} অর্ডার confirmed! Tracking: {id}");
  const [toast,  setToast]  = useState<string|null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout>|null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastRef.current) clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const toggleSource = (i: number) => {
    setSources(prev => prev.map((s,j) => j===i ? {...s,on:!s.on} : s));
    showToast(sources[i].name + (sources[i].on ? " disconnected!" : " connected!"));
  };

  const globalOn = callOn && smsOn && fakeOn;

  const pipeSteps = [
    { label:"Order Source",      color:"#818cf8", on:sources.some(s=>s.on), onToggle:null as any,          sub: sources.filter(s=>s.on).map(s=>s.name).join(", ") || "কোনো source নেই" },
    { label:"Fake AI Detection", color:"#c084fc", on:fakeOn,    onToggle:()=>{ setFakeOn(v=>!v);    showToast("Fake AI "    +(fakeOn?"বন্ধ":"চালু")); }, sub:"Suspicious order detect করে" },
    { label:"COD Phone Call",    color:"#22c55e", on:callOn,    onToggle:()=>{ setCallOn(v=>!v);    showToast("COD Call "   +(callOn?"বন্ধ 👋":"চালু 🎉")); }, sub:"Auto call — confirm/cancel" },
    { label:"SMS Fallback",      color:"#38bdf8", on:smsOn,     onToggle:()=>{ setSmsOn(v=>!v);     showToast("SMS "        +(smsOn?"বন্ধ":"চালু")); }, sub:"না ধরলে SMS যাবে" },
    { label:"WhatsApp Confirm",  color:"#25D366", on:waOn,      onToggle:()=>{ setWaOn(v=>!v);      showToast("WhatsApp "  +(waOn?"বন্ধ":"চালু")); }, sub:"Confirmed হলে WA message" },
    { label:"Courier Auto-Book", color:"#a855f7", on:courierOn, onToggle:()=>{ setCourierOn(v=>!v); showToast("Auto Courier "+(courierOn?"বন্ধ":"চালু")); }, sub:"Pathao / Steadfast / RedX" },
    { label:"Analytics",         color:"#f59e0b", on:true,      onToggle:null as any,                sub:"Real-time order tracking" },
  ];

  const activeCount = pipeSteps.filter(s=>s.on).length;

  function renderPipeline() {
    return (
      <>
        <Card style={{ padding:"12px 12px 14px" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8 }}>
            <div>
              <div style={{ fontSize:13, fontWeight:500, color:C.text, display:"flex", alignItems:"center", gap:6 }}>
                🔀 Automation Pipeline
              </div>
              <div style={{ fontSize:12, color:C.textSec, marginTop:2 }}>
                {activeCount}/{pipeSteps.length} steps চালু — {pipeSteps.filter(s=>s.on&&s.onToggle).length} টি connected
              </div>
            </div>
            <Badge color={activeCount>=4?C.green:C.amber} bg={activeCount>=4?C.greenBg:C.amberBg} border={activeCount>=4?C.greenBorder:C.amberBorder}>
              {activeCount>=4?"● Running":"◐ Partial"}
            </Badge>
          </div>
          <Scene3D steps={pipeSteps} />
        </Card>
        <Card style={{ padding:"8px 16px" }}>
          {pipeSteps.map((s,i) => (
            <div key={i} style={{ display:"flex", gap:12, marginBottom:4,
              animation:"cod-fadeUp 0.35s ease both", animationDelay:`${i*0.05}s` }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flexShrink:0 }}>
                <div style={{ width:38, height:38, borderRadius:"50%", display:"flex", alignItems:"center",
                  justifyContent:"center", fontSize:17, border:`2px solid ${s.on?s.color:"transparent"}`,
                  color:s.on?s.color:C.textSec, background:s.on?`${s.color}18`:"rgba(255,255,255,0.04)" }}>
                  {ICONS[["plug","shield","phone","message","whatsapp","truck","chart"][i]??] || "●"}
                </div>
                {i < pipeSteps.length-1 && (
                  <div style={{ width:2, flex:1, minHeight:18, margin:"3px 0", borderRadius:1,
                    background:s.on?`${s.color}50`:C.border }} />
                )}
              </div>
              <div className="cod-pipe-body"
                style={{ flex:1, background:C.bgSec, border:`1px solid ${s.on?s.color+"55":C.border}`,
                  borderRadius:C.radius, padding:"10px 12px", marginBottom:4,
                  display:"flex", alignItems:"center", justifyContent:"space-between",
                  cursor:s.onToggle?"pointer":"default", transition:"border-color 0.2s, transform 0.15s" }}
                onClick={s.onToggle||undefined}>
                <div>
                  <div style={{ fontSize:13, fontWeight:500, color:C.text }}>{s.label}</div>
                  <div style={{ fontSize:11, color:C.textSec, marginTop:2 }}>{s.sub}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <Badge color={s.on?C.green:C.gray} bg={s.on?C.greenBg:C.grayBg} border={s.on?C.greenBorder:C.grayBorder}>
                    {s.on?"● On":"○ Off"}
                  </Badge>
                  {s.onToggle && <Toggle on={s.on} onChange={s.onToggle} />}
                </div>
              </div>
            </div>
          ))}
        </Card>
      </>
    );
  }

  function renderOrders() {
    return (
      <>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <span style={{ fontSize:11, fontWeight:500, color:C.textSec, textTransform:"uppercase", letterSpacing:"0.06em" }}>Live orders</span>
          <Badge color={C.green} bg={C.greenBg} border={C.greenBorder}>🔵 {ORDERS_DATA.length} orders</Badge>
        </div>
        {ORDERS_DATA.map((o,i) => {
          const sm = STATUS_META[o.status];
          const cm = COURIER_META[o.courier];
          return (
            <div key={i} style={{ background:C.bgSec,
              border:`1px solid ${o.fake?C.redBorder:C.border}`,
              borderRadius:C.radius, padding:"11px 13px", marginBottom:8,
              animation:"cod-fadeUp 0.3s ease both", animationDelay:`${i*0.05}s` }}>
              {o.fake && (
                <div style={{ display:"flex", alignItems:"center", gap:6, background:C.redBg,
                  borderRadius:6, padding:"4px 8px", marginBottom:8, fontSize:11, color:C.red }}>
                  ⚠️ AI: Suspicious order
                </div>
              )}
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:500, color:C.text }}>{o.name}</div>
                  <div style={{ fontSize:11, color:C.textSec, marginTop:2 }}>{o.phone} · {o.id}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:14, fontWeight:500, color:C.blue }}>{o.amount}</div>
                  <div style={{ fontSize:11, color:C.textSec, marginTop:2 }}>{o.time}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                <Badge color={sm.color} bg={sm.bg} border={`1px solid ${sm.color}44`}>{sm.label}</Badge>
                <Badge color={cm.color} bg={cm.bg} border={`1px solid ${cm.color}44`}>🚚 {cm.label}</Badge>
              </div>
            </div>
          );
        })}
      </>
    );
  }

  function renderCourier() {
    return (
      <>
        <Card>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:4 }}>
            <div style={{ fontSize:13, fontWeight:500, color:C.text, display:"flex", alignItems:"center", gap:6 }}>
              🚚 Auto Courier Booking
            </div>
            <Toggle on={courierOn} onChange={()=>{ setCourierOn(v=>!v); showToast("Courier "+(courierOn?"বন্ধ":"চালু")); }} />
          </div>
          <div style={{ fontSize:12, color:C.textSec }}>Confirmed order → automatically courier book হবে</div>
        </Card>
        <div style={{ fontSize:11, fontWeight:500, color:C.textSec, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:10 }}>
          Courier select করুন
        </div>
        {COURIERS.map(c => (
          <div key={c.id} className="cod-courier"
            style={{ display:"flex", alignItems:"center", gap:12, cursor:"pointer",
              border:`${selCourier===c.id?"2px solid "+C.blue:"1px solid "+C.border}`,
              borderRadius:C.radius, padding:"11px 13px", marginBottom:8, transition:"border-color 0.2s" }}
            onClick={() => { setSelCourier(c.id); showToast(c.name+" selected!"); }}>
            <div style={{ width:36, height:36, borderRadius:8, background:"rgba(255,255,255,0.06)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{c.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:500, color:C.text }}>{c.name}</div>
              <div style={{ fontSize:11, color:C.textSec }}>{c.desc}</div>
            </div>
            {selCourier===c.id && (
              <Badge color={C.blue} bg={C.blueBg} border={C.blueBorder}>✓ Selected</Badge>
            )}
          </div>
        ))}
        <button className="cod-save" onClick={()=>showToast("Courier saved! ✓")}
          style={{ width:"100%", padding:12, borderRadius:C.radius, background:C.green, color:"#fff",
            fontSize:14, fontWeight:500, border:"none", cursor:"pointer", display:"flex",
            alignItems:"center", justifyContent:"center", gap:7, marginTop:14, transition:"opacity 0.15s",
            fontFamily:C.font }}>
          💾 Save করুন
        </button>
      </>
    );
  }

  function renderSmsWa() {
    return (
      <>
        <Card style={{ border:`1px solid ${C.blueBorder}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
            <div style={{ fontSize:13, fontWeight:500, color:C.blue, display:"flex", alignItems:"center", gap:6 }}>
              💬 SMS Fallback
            </div>
            <Toggle on={smsOn} onChange={()=>{ setSmsOn(v=>!v); showToast("SMS "+(smsOn?"বন্ধ":"চালু")); }} />
          </div>
          <div style={{ fontSize:12, color:C.textSec, marginBottom:8 }}>Phone না ধরলে auto SMS যাবে</div>
          <label style={{ fontSize:11, color:C.textSec, fontWeight:500 }}>SMS Message</label>
          <textarea value={smsMsg} onChange={e=>setSmsMsg(e.target.value)}
            style={{ fontSize:13, borderRadius:C.radius, width:"100%", background:"rgba(255,255,255,0.05)",
              border:`1px solid ${C.borderMd}`, color:C.text, padding:"9px 11px", outline:"none",
              fontFamily:C.font, marginTop:4, resize:"vertical", minHeight:66, display:"block" }} />
          <div style={{ fontSize:10, color:C.textSec, marginTop:4 }}>{`{amount}`} = টাকা · {`{link}`} = confirm link</div>
        </Card>
        <Card style={{ border:`1px solid ${C.greenBorder}` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
            <div style={{ fontSize:13, fontWeight:500, color:C.green, display:"flex", alignItems:"center", gap:6 }}>
              📱 WhatsApp Confirm
            </div>
            <Toggle on={waOn} onChange={()=>{ setWaOn(v=>!v); showToast("WhatsApp "+(waOn?"বন্ধ":"চালু")); }} />
          </div>
          <div style={{ fontSize:12, color:C.textSec, marginBottom:8 }}>Order confirmed হলে WA receipt যাবে</div>
          <label style={{ fontSize:11, color:C.textSec, fontWeight:500 }}>WA Message</label>
          <textarea value={waMsg} onChange={e=>setWaMsg(e.target.value)}
            style={{ fontSize:13, borderRadius:C.radius, width:"100%", background:"rgba(255,255,255,0.05)",
              border:`1px solid ${C.borderMd}`, color:C.text, padding:"9px 11px", outline:"none",
              fontFamily:C.font, marginTop:4, resize:"vertical", minHeight:66, display:"block" }} />
          <div style={{ fontSize:10, color:C.textSec, marginTop:4 }}>{`{amount}`} = টাকা · {`{id}`} = order ID</div>
        </Card>
        <button className="cod-save" onClick={()=>showToast("SMS/WA saved! ✓")}
          style={{ width:"100%", padding:12, borderRadius:C.radius, background:C.green, color:"#fff",
            fontSize:14, fontWeight:500, border:"none", cursor:"pointer", display:"flex",
            alignItems:"center", justifyContent:"center", gap:7, marginTop:2, transition:"opacity 0.15s",
            fontFamily:C.font }}>
          💾 Save করুন
        </button>
      </>
    );
  }

  function renderAnalytics() {
    const stats = [
      { label:"আজকের Revenue", val:"৳৩২,৪৫০", color:C.green },
      { label:"Total Calls",   val:"47",        color:C.blue },
      { label:"Fake Blocked",  val:"9",         color:C.red },
      { label:"Success Rate",  val:"81%",        color:C.amber },
    ];
    const bars  = [30,45,28,52,38,47,61];
    const days  = ["র","স","ব","ব","শ","শ","র"];
    const maxB  = Math.max(...bars);
    return (
      <>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:12 }}>
          {stats.map(s=>(
            <div key={s.label} style={{ background:"rgba(255,255,255,0.04)", borderRadius:C.radius, padding:"12px 14px" }}>
              <div style={{ fontSize:22, fontWeight:500, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:11, color:C.textSec, marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <Card>
          <div style={{ fontSize:12, fontWeight:500, color:C.textSec, marginBottom:10 }}>Weekly confirmed orders</div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:5, height:56, marginTop:12 }}>
            {bars.map((v,i)=>(
              <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                <div className="cod-bar" style={{ width:"100%", height:Math.round((v/maxB)*52), background:C.blue }} />
                <span style={{ fontSize:10, color:C.textSec }}>{days[i]}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card style={{ background:C.greenBg, border:`1px solid ${C.greenBorder}` }}>
          <div style={{ fontSize:12, fontWeight:500, color:C.green }}>🏆 আজকের সাফল্য</div>
          <div style={{ fontSize:11, color:C.green, marginTop:4 }}>৯টি fake order বাঁচানো — saved ৳৫,৪০০</div>
        </Card>
      </>
    );
  }

  function renderSettings() {
    const selects = [
      { label:"AI Voice", key:"voice", val:voice, set:setVoice, opts:[["bangla_female","বাংলা (মহিলা)"],["bangla_male","বাংলা (পুরুষ)"]] },
      { label:"Retry",    key:"retry", val:retry, set:setRetry, opts:[["1","১ বার"],["2","২ বার"],["3","৩ বার"]] },
      { label:"Delay",    key:"delay", val:delay, set:setDelay, opts:[["2","২ মিনিট পর"],["5","৫ মিনিট পর"],["10","১০ মিনিট পর"]] },
    ];
    return (
      <>
        <Card>
          <div style={{ fontSize:13, fontWeight:500, color:C.text, marginBottom:10, display:"flex", alignItems:"center", gap:6 }}>
            🔌 Order Sources
          </div>
          {sources.map((s,i)=>(
            <div key={s.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0",
              borderBottom:i<sources.length-1?`1px solid ${C.border}`:"none" }}>
              <div style={{ width:8, height:8, borderRadius:"50%", flexShrink:0, background:s.on?s.color:"rgba(255,255,255,0.2)" }} />
              <div style={{ flex:1, fontSize:13, color:C.text }}>{s.name}</div>
              <button onClick={()=>toggleSource(i)}
                style={{ fontSize:12, fontWeight:500, padding:"5px 12px", borderRadius:6, cursor:"pointer",
                  border:`1px solid ${s.on?C.redBorder:C.greenBorder}`,
                  background:s.on?C.redBg:C.greenBg, color:s.on?C.red:C.green,
                  fontFamily:C.font, transition:"opacity 0.15s" }}>
                {s.on?"Disconnect":"Connect"}
              </button>
            </div>
          ))}
        </Card>
        <Card>
          <div style={{ fontSize:13, fontWeight:500, color:C.text, marginBottom:10, display:"flex", alignItems:"center", gap:6 }}>
            📞 Call Settings
          </div>
          {selects.map(f=>(
            <div key={f.key} style={{ marginBottom:10 }}>
              <label style={{ fontSize:11, fontWeight:500, color:C.textSec, display:"block", marginBottom:4 }}>{f.label}</label>
              <select value={f.val} onChange={e=>f.set(e.target.value)}
                style={{ fontSize:13, borderRadius:C.radius, width:"100%", background:"rgba(255,255,255,0.05)",
                  border:`1px solid ${C.borderMd}`, color:C.text, padding:"9px 11px", outline:"none", fontFamily:C.font }}>
                {f.opts.map(([v,l])=>(
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
          ))}
        </Card>
        <button className="cod-save" onClick={()=>showToast("সব settings saved! ✓")}
          style={{ width:"100%", padding:12, borderRadius:C.radius, background:C.green, color:"#fff",
            fontSize:14, fontWeight:500, border:"none", cursor:"pointer", display:"flex",
            alignItems:"center", justifyContent:"center", gap:7, marginTop:2, transition:"opacity 0.15s",
            fontFamily:C.font }}>
          💾 সব Settings Save করুন
        </button>
      </>
    );
  }

  const tabContent: Record<string, ()=>React.ReactNode> = {
    pipeline: renderPipeline,
    orders:   renderOrders,
    courier:  renderCourier,
    sms_wa:   renderSmsWa,
    analytics:renderAnalytics,
    settings: renderSettings,
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:C.font, color:C.text }}>
      {/* Toast */}
      {toast && (
        <div style={{ position:"fixed", top:14, left:"50%", transform:"translateX(-50%)",
          background:C.greenBg, color:C.green, border:`1px solid ${C.greenBorder}`,
          borderRadius:C.radius, padding:"8px 18px", fontSize:13, fontWeight:500,
          zIndex:999, whiteSpace:"nowrap", animation:"cod-popIn 0.25s ease", pointerEvents:"none" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ background:C.bgSec, borderBottom:`1px solid ${C.border}`, padding:"14px 16px",
        display:"flex", alignItems:"center", gap:12, position:"sticky", top:0, zIndex:50 }}>
        {onBack && (
          <button onClick={onBack} style={{ background:"none", border:"none", color:C.textSec,
            cursor:"pointer", fontSize:20, lineHeight:1, padding:"0 4px", marginRight:4 }}>←</button>
        )}
        <div style={{ width:40, height:40, borderRadius:12,
          background:"linear-gradient(135deg, #16a34a, #15803d)",
          display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:19 }}>
          📞
        </div>
        <div>
          <div style={{ fontSize:15, fontWeight:500, color:C.text }}>COD Automation</div>
          <div style={{ fontSize:12, color:C.textSec, marginTop:2 }}>{activeCount}/7 steps active</div>
        </div>
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8, fontSize:12, color:C.textSec }}>
          <span>All</span>
          <Toggle on={globalOn} onChange={()=>{
            const next = !globalOn;
            setCallOn(next); setSmsOn(next); setFakeOn(next);
            showToast("সব automation "+(next?"চালু 🎉":"বন্ধ"));
          }} />
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", overflowX:"auto", borderBottom:`1px solid ${C.border}`,
        background:C.bgSec, position:"sticky", top:68, zIndex:40 }}>
        {TABS.map(t=>(
          <button key={t.k} className="cod-tab"
            onClick={()=>setTab(t.k)}
            style={{ flexShrink:0, padding:"10px 14px", fontSize:12, fontWeight:500,
              color: tab===t.k ? C.blue : C.textSec,
              borderBottom: tab===t.k ? `2px solid ${C.blue}` : "2px solid transparent",
              border:"none", background:"none", cursor:"pointer",
              display:"flex", alignItems:"center", gap:5, whiteSpace:"nowrap", transition:"color 0.15s" }}>
            {ICONS[t.icon]} {t.l}
          </button>
        ))}
      </div>

      {/* Body */}
      <div style={{ padding:16 }}>
        {(tabContent[tab]??tabContent.pipeline)()}
      </div>
    </div>
  );
}

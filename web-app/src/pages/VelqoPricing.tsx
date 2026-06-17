import { useState } from "react";
import { Check, ArrowRight, Copy, CheckCheck, X, Zap, Building2, Users, Rocket } from "lucide-react";

const BkashLogo = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="44" height="44" rx="10" fill="#E2136E"/>
    <text x="22" y="28" textAnchor="middle" fill="white" fontSize="19" fontWeight="900" fontFamily="'Georgia', serif" letterSpacing="-0.5">bK</text>
  </svg>
);

const NagadLogo = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="44" height="44" rx="10" fill="#F26522"/>
    <path d="M12 32 L22 12 L32 32 Z" fill="white" opacity="0.95"/>
    <path d="M16 32 L22 20 L28 32 Z" fill="#F26522"/>
    <rect x="10" y="33" width="24" height="3" rx="1.5" fill="white" opacity="0.9"/>
  </svg>
);

const RocketBankLogo = ({ size = 44 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="44" height="44" rx="10" fill="#6D1E8A"/>
    <circle cx="22" cy="20" r="8" fill="none" stroke="white" strokeWidth="2.5"/>
    <circle cx="22" cy="20" r="3.5" fill="white"/>
    <rect x="20" y="28" width="4" height="8" rx="2" fill="white"/>
    <circle cx="22" cy="38" r="2.5" fill="white" opacity="0.5"/>
  </svg>
);

const VisaLogo = ({ height = 28 }: { height?: number }) => (
  <svg height={height} viewBox="0 0 80 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="22" fill="#1A1F71" fontSize="26" fontWeight="900" fontFamily="'Times New Roman', Georgia, serif" fontStyle="italic" letterSpacing="1">VISA</text>
  </svg>
);

const MastercardLogo = ({ height = 32 }: { height?: number }) => (
  <svg height={height} viewBox="0 0 52 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#EB001B"/>
    <circle cx="36" cy="16" r="16" fill="#F79E1B"/>
    <path d="M26 4.5 C29.8 7.5 32 11.5 32 16 C32 20.5 29.8 24.5 26 27.5 C22.2 24.5 20 20.5 20 16 C20 11.5 22.2 7.5 26 4.5Z" fill="#FF5F00"/>
  </svg>
);

const plansData = [
  { id: "starter", name: "Starter", price: "৳999", period: "/মাস", desc: "ব্যক্তিগত শুরুর জন্য", accent: "#a78bfa", iconKey: "zap", features: ["১টি Facebook Account","১টি WhatsApp Number","১টি Instagram Account","AI Chatbot (Basic)","Basic Automation"], cta: "শুরু করুন", popular: false, badge: null },
  { id: "pro", name: "Pro", price: "৳2,500", period: "/মাস", desc: "ছোট ব্যবসার জন্য পারফেক্ট", accent: "#818cf8", iconKey: "rocket", features: ["৫টি Facebook Accounts","৫টি WhatsApp Numbers","৫টি Instagram Accounts","AI Chatbot + Advanced AI","AI Banner Designer","Order Management","Priority Support"], cta: "Pro নিন", popular: true, badge: "সবচেয়ে জনপ্রিয়" },
  { id: "business", name: "Business", price: "৳5,000", period: "/মাস", desc: "বড় প্রতিষ্ঠানের জন্য", accent: "#22d3ee", iconKey: "building", features: ["Unlimited Accounts","Advanced AI Automation","AI Auditor + Smart Reports","Order Management System","Team Members Access","API Access","Priority Support"], cta: "Business নিন", popular: false, badge: null },
  { id: "agency", name: "Agency", price: "৳12,499", period: "/মাস", desc: "Agency ও Enterprise এর জন্য", accent: "#fbbf24", iconKey: "users", features: ["Everything in Business","White Label Option","Client Management Panel","Custom Integrations","Dedicated Support Manager","Live Training Sessions"], cta: "Contact Sales", popular: false, badge: "Enterprise" },
];

const paymentData = [
  { id: "bkash", name: "bKash", tagline: "Mobile Banking", accent: "#E2136E", number: "01700-000000", steps: ["bKash App খুলুন",'"Send Money" তে ক্লিক করুন',"নম্বর দিন: 01700-000000","পরিমাণ লিখুন ও পাঠান","Transaction ID সংরক্ষণ করুন"] },
  { id: "nagad", name: "Nagad", tagline: "Digital Financial Service", accent: "#F26522", number: "01700-000000", steps: ["Nagad App খুলুন",'"Send Money" তে ক্লিক করুন',"নম্বর দিন: 01700-000000","পরিমাণ লিখুন ও পাঠান","Transaction ID সংরক্ষণ করুন"] },
  { id: "rocket", name: "Rocket", tagline: "Dutch-Bangla Mobile Banking", accent: "#6D1E8A", number: "01700-000000", steps: ["Rocket App বা *322# ডায়াল করুন",'"Send Money" বেছে নিন',"নম্বর দিন: 01700-000000","পরিমাণ লিখুন ও পাঠান","Transaction ID সংরক্ষণ করুন"] },
  { id: "card", name: "Visa / Mastercard", tagline: "Credit & Debit Card", accent: "#6366f1", number: null, steps: ["Card নম্বর (16 digits) দিন","Expiry Date দিন (MM/YY)","CVV নম্বর দিন (3 digits)","OTP verify করুন","Payment সম্পন্ন হবে"] },
];

type PlanData = typeof plansData[number];
type PaymentMethodData = typeof paymentData[number];

function PlanIcon({ iconKey, color }: { iconKey: string; color: string }) {
  if (iconKey === "zap") return <Zap size={18} color={color}/>;
  if (iconKey === "rocket") return <Rocket size={18} color={color}/>;
  if (iconKey === "building") return <Building2 size={18} color={color}/>;
  if (iconKey === "users") return <Users size={18} color={color}/>;
  return null;
}

function PaymentLogo({ id, large }: { id: string; large?: boolean }) {
  const size = large ? 44 : 32;
  if (id === "bkash") return <BkashLogo size={size}/>;
  if (id === "nagad") return <NagadLogo size={size}/>;
  if (id === "rocket") return <RocketBankLogo size={size}/>;
  if (id === "card") {
    const h = large ? 22 : 16;
    const mh = large ? 28 : 20;
    return <div style={{display:"flex",alignItems:"center",gap: large ? "10px" : "6px"}}><VisaLogo height={h}/><MastercardLogo height={mh}/></div>;
  }
  return null;
}

export default function VelqoPricing() {
  const [selectedPlan, setSelectedPlan] = useState<PlanData | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodData | null>(null);
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [txnId, setTxnId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const openModal = (plan: PlanData) => { setSelectedPlan(plan); setSelectedMethod(null); setStep(1); setCopied(false); setTxnId(""); setSubmitted(false); };
  const closeModal = () => setSelectedPlan(null);
  const copyNumber = (num: string) => { navigator.clipboard.writeText(num.replace(/-/g,"")); setCopied(true); setTimeout(()=>setCopied(false),2500); };
  const handleSubmit = () => { if(txnId.trim().length>0) setSubmitted(true); };

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(150deg,#07030f 0%,#0f0622 45%,#080d1a 100%)", fontFamily:"'Segoe UI',system-ui,sans-serif", padding:"56px 16px 72px", color:"white" }}>

      <div style={{ textAlign:"center", marginBottom:"60px" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:"7px", background:"rgba(139,92,246,0.12)", border:"1px solid rgba(167,139,250,0.28)", borderRadius:"999px", padding:"6px 20px", fontSize:"11px", letterSpacing:"2.5px", color:"#c4b5fd", textTransform:"uppercase", marginBottom:"22px" }}>
          <Zap size={11} color="#c4b5fd"/> Pricing Plans
        </div>
        <h1 style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:800, margin:"0 0 14px", lineHeight:1.12, letterSpacing:"-1px" }}>
          Simple, <span style={{ background:"linear-gradient(90deg,#a78bfa,#60a5fa)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Transparent</span> Pricing
        </h1>
        <p style={{ color:"#64748b", fontSize:"15px", maxWidth:"400px", margin:"0 auto", lineHeight:1.7 }}>বিনামূল্যে শুরু করুন। প্রস্তুত হলে Upgrade করুন।<br/>কোনো লুকানো চার্জ নেই।</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))", gap:"16px", maxWidth:"1060px", margin:"0 auto 64px" }}>
        {plansData.map(plan => (
          <div key={plan.id} style={{ position:"relative", background:plan.popular?"linear-gradient(160deg,rgba(109,40,217,0.28),rgba(67,25,170,0.14))":"rgba(255,255,255,0.026)", border:`1px solid ${plan.popular?"rgba(139,92,246,0.5)":"rgba(255,255,255,0.06)"}`, borderRadius:"20px", padding:"26px 20px 22px", transition:"transform .2s,box-shadow .2s" }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLDivElement).style.transform="translateY(-5px)"; (e.currentTarget as HTMLDivElement).style.boxShadow="0 20px 48px rgba(0,0,0,.5)"; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLDivElement).style.transform="translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow="none"; }}
          >
            {plan.badge && <div style={{ position:"absolute", top:"-12px", left:"50%", transform:"translateX(-50%)", background:plan.popular?"linear-gradient(90deg,#7c3aed,#a78bfa)":"linear-gradient(90deg,#d97706,#fbbf24)", borderRadius:"999px", padding:"3px 16px", fontSize:"10px", fontWeight:700, whiteSpace:"nowrap" }}>{plan.badge}</div>}
            <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
              <div style={{ width:"30px", height:"30px", borderRadius:"8px", background:`${plan.accent}18`, border:`1px solid ${plan.accent}33`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <PlanIcon iconKey={plan.iconKey} color={plan.accent}/>
              </div>
              <span style={{ fontSize:"13px", fontWeight:700, color:plan.accent, letterSpacing:"1px", textTransform:"uppercase" }}>{plan.name}</span>
            </div>
            <div style={{ marginBottom:"4px" }}>
              <span style={{ fontSize:"clamp(32px,4vw,40px)", fontWeight:800, letterSpacing:"-1px" }}>{plan.price}</span>
              <span style={{ fontSize:"13px", color:"#475569", fontWeight:400, marginLeft:"2px" }}>{plan.period}</span>
            </div>
            <p style={{ fontSize:"12px", color:"#475569", margin:"0 0 20px" }}>{plan.desc}</p>
            <ul style={{ listStyle:"none", padding:0, margin:"0 0 22px", display:"flex", flexDirection:"column", gap:"9px" }}>
              {plan.features.map(f => (
                <li key={f} style={{ display:"flex", alignItems:"flex-start", gap:"9px", fontSize:"13px", color:"#94a3b8" }}>
                  <span style={{ marginTop:"1px", flexShrink:0 }}><Check size={14} color={plan.accent} strokeWidth={2.5}/></span>{f}
                </li>
              ))}
            </ul>
            <button onClick={()=>openModal(plan)} style={{ width:"100%", padding:"12px", borderRadius:"10px", background:plan.popular?"linear-gradient(90deg,#6d28d9,#8b5cf6)":"transparent", border:plan.popular?"none":`1px solid ${plan.accent}55`, color:"white", fontWeight:600, fontSize:"13px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:"7px", transition:"opacity .18s" }}
              onMouseEnter={e=>(e.currentTarget as HTMLButtonElement).style.opacity=".78"} onMouseLeave={e=>(e.currentTarget as HTMLButtonElement).style.opacity="1"}>
              {plan.cta} <ArrowRight size={14}/>
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign:"center", maxWidth:"540px", margin:"0 auto" }}>
        <p style={{ color:"#334155", fontSize:"11px", letterSpacing:"2px", textTransform:"uppercase", marginBottom:"18px" }}>আমরা যে পেমেন্ট মেথড সাপোর্ট করি</p>
        <div style={{ display:"flex", justifyContent:"center", gap:"10px", flexWrap:"wrap" }}>
          {paymentData.map(m => (
            <div key={m.id} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"10px", padding:"10px 18px", display:"flex", alignItems:"center", gap:"10px" }}>
              <PaymentLogo id={m.id}/>
              {m.id!=="card" && <span style={{ fontSize:"12px", fontWeight:600, color:"#64748b" }}>{m.name}</span>}
            </div>
          ))}
        </div>
      </div>

      {selectedPlan && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.75)", backdropFilter:"blur(12px)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:9999, padding:"16px" }} onClick={closeModal}>
          <div style={{ background:"linear-gradient(145deg,#0f0622,#07030f)", border:"1px solid rgba(139,92,246,0.28)", borderRadius:"24px", padding:"28px 26px", width:"100%", maxWidth:"420px", maxHeight:"90vh", overflowY:"auto", position:"relative", boxShadow:"0 40px 80px rgba(0,0,0,.7)" }} onClick={e=>e.stopPropagation()}>
            <button onClick={closeModal} style={{ position:"absolute", top:"14px", right:"14px", background:"rgba(255,255,255,0.06)", border:"none", color:"#64748b", width:"30px", height:"30px", borderRadius:"50%", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}><X size={14}/></button>
            <div style={{ background:"rgba(109,40,217,0.1)", border:"1px solid rgba(109,40,217,0.22)", borderRadius:"12px", padding:"12px 16px", marginBottom:"22px" }}>
              <div style={{ fontSize:"10px", color:"#7c3aed", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:"4px" }}>Selected Plan</div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:700, fontSize:"16px" }}>{selectedPlan.name}</span>
                <span style={{ fontWeight:800, fontSize:"19px", color:"#a78bfa" }}>{selectedPlan.price}<span style={{ fontSize:"11px", color:"#475569", fontWeight:400 }}>{selectedPlan.period}</span></span>
              </div>
            </div>

            {step===1 && !submitted && (
              <>
                <h3 style={{ margin:"0 0 14px", fontSize:"15px", fontWeight:700, color:"#e2e8f0" }}>পেমেন্ট মেথড বেছে নিন</h3>
                <div style={{ display:"flex", flexDirection:"column", gap:"8px" }}>
                  {paymentData.map(method => (
                    <button key={method.id} onClick={()=>{ setSelectedMethod(method); setStep(2); }} style={{ display:"flex", alignItems:"center", gap:"14px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"12px", padding:"11px 14px", cursor:"pointer", color:"white", textAlign:"left", transition:"all .18s" }}
                      onMouseEnter={e=>{ (e.currentTarget as HTMLButtonElement).style.background="rgba(109,40,217,0.18)"; (e.currentTarget as HTMLButtonElement).style.borderColor="rgba(139,92,246,0.35)"; }}
                      onMouseLeave={e=>{ (e.currentTarget as HTMLButtonElement).style.background="rgba(255,255,255,0.03)"; (e.currentTarget as HTMLButtonElement).style.borderColor="rgba(255,255,255,0.07)"; }}>
                      <div style={{ flexShrink:0 }}><PaymentLogo id={method.id} large/></div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontWeight:600, fontSize:"13px" }}>{method.name}</div>
                        <div style={{ fontSize:"11px", color:"#475569", marginTop:"2px" }}>{method.tagline}</div>
                      </div>
                      <ArrowRight size={14} color="#475569"/>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step===2 && selectedMethod && !submitted && (
              <>
                <button onClick={()=>setStep(1)} style={{ background:"none", border:"none", color:"#7c3aed", cursor:"pointer", fontSize:"12px", marginBottom:"16px", padding:0, display:"flex", alignItems:"center", gap:"5px", fontWeight:600 }}>← ফিরে যান</button>
                <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"18px" }}>
                  <PaymentLogo id={selectedMethod.id} large/>
                  <div>
                    <div style={{ fontWeight:700, fontSize:"17px" }}>{selectedMethod.name}</div>
                    <div style={{ fontSize:"11px", color:"#475569" }}>{selectedMethod.tagline}</div>
                  </div>
                </div>
                {selectedMethod.number && (
                  <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"12px", padding:"12px 14px", marginBottom:"14px" }}>
                    <div style={{ fontSize:"10px", color:"#475569", marginBottom:"7px", textTransform:"uppercase", letterSpacing:"1px" }}>Send Money নম্বর</div>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                      <span style={{ fontSize:"20px", fontWeight:800, letterSpacing:"2px" }}>{selectedMethod.number}</span>
                      <button onClick={()=>copyNumber(selectedMethod.number!)} style={{ display:"flex", alignItems:"center", gap:"5px", background:copied?"rgba(34,197,94,0.15)":"rgba(109,40,217,0.2)", border:`1px solid ${copied?"#22c55e33":"#7c3aed44"}`, borderRadius:"7px", padding:"6px 11px", color:copied?"#22c55e":"#a78bfa", cursor:"pointer", fontSize:"11px", fontWeight:600 }}>
                        {copied?<CheckCheck size={13}/>:<Copy size={13}/>} {copied?"Copied":"Copy"}
                      </button>
                    </div>
                  </div>
                )}
                <div style={{ background:"rgba(109,40,217,0.1)", border:"1px solid rgba(109,40,217,0.2)", borderRadius:"10px", padding:"10px 14px", marginBottom:"14px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:"12px", color:"#64748b" }}>পেমেন্ট পরিমাণ</span>
                  <span style={{ fontSize:"19px", fontWeight:800, color:"#a78bfa" }}>{selectedPlan.price}</span>
                </div>
                <div style={{ marginBottom:"18px" }}>
                  <div style={{ fontSize:"10px", color:"#475569", textTransform:"uppercase", letterSpacing:"1.5px", marginBottom:"10px" }}>ধাপগুলো অনুসরণ করুন</div>
                  {selectedMethod.steps.map((s,i) => (
                    <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:"10px", padding:"7px 0", borderBottom:i<selectedMethod!.steps.length-1?"1px solid rgba(255,255,255,0.04)":"none" }}>
                      <div style={{ minWidth:"20px", height:"20px", background:"rgba(109,40,217,0.25)", border:"1px solid rgba(139,92,246,0.3)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"10px", fontWeight:700, color:"#a78bfa", flexShrink:0 }}>{i+1}</div>
                      <span style={{ fontSize:"12px", color:"#94a3b8", lineHeight:1.65 }}>{s}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom:"14px" }}>
                  <label style={{ fontSize:"11px", color:"#64748b", display:"block", marginBottom:"7px" }}>Transaction ID / Reference নম্বর লিখুন *</label>
                  <input value={txnId} onChange={e=>setTxnId(e.target.value)} placeholder="যেমন: 8N7A2C1B0D..." style={{ width:"100%", padding:"11px 13px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"9px", color:"white", fontSize:"13px", outline:"none", boxSizing:"border-box" }}/>
                </div>
                <button onClick={handleSubmit} disabled={txnId.trim().length===0} style={{ width:"100%", padding:"13px", background:txnId.trim().length>0?"linear-gradient(90deg,#5b21b6,#7c3aed)":"rgba(255,255,255,0.05)", border:"none", borderRadius:"10px", color:txnId.trim().length>0?"white":"#334155", fontWeight:700, fontSize:"14px", cursor:txnId.trim().length>0?"pointer":"not-allowed", display:"flex", alignItems:"center", justifyContent:"center", gap:"7px" }}
                  onMouseEnter={e=>{ if(txnId.trim().length>0) (e.currentTarget as HTMLButtonElement).style.opacity=".8"; }} onMouseLeave={e=>(e.currentTarget as HTMLButtonElement).style.opacity="1"}>
                  <Check size={15}/> Confirm Payment
                </button>
              </>
            )}

            {submitted && (
              <div style={{ textAlign:"center", padding:"10px 0" }}>
                <div style={{ width:"64px", height:"64px", borderRadius:"50%", background:"rgba(34,197,94,0.15)", border:"1px solid rgba(34,197,94,0.3)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}><CheckCheck size={28} color="#22c55e"/></div>
                <h2 style={{ margin:"0 0 8px", fontSize:"20px", fontWeight:800 }}>পেমেন্ট Submitted!</h2>
                <p style={{ color:"#64748b", fontSize:"13px", marginBottom:"5px" }}>Transaction ID: <strong style={{ color:"#a78bfa" }}>{txnId}</strong></p>
                <p style={{ color:"#475569", fontSize:"12px", marginBottom:"20px" }}>আমরা verify করার পর <strong style={{ color:"#e2e8f0" }}>২৪ ঘণ্টার মধ্যে</strong> account activate করব।</p>
                <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"10px", padding:"12px", fontSize:"12px", color:"#64748b", marginBottom:"18px" }}>
                  সাহায্যের জন্য WhatsApp করুন<br/><strong style={{ color:"white", fontSize:"15px" }}>01700-000000</strong>
                </div>
                <button onClick={closeModal} style={{ width:"100%", padding:"11px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"9px", color:"#64748b", cursor:"pointer", fontSize:"13px", fontWeight:600 }}>বন্ধ করুন</button>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

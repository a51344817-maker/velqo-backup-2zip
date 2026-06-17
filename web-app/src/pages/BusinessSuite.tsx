import { useState, useEffect, useRef, useCallback } from "react";

// ── Particle System ───────────────────────────────────────────────────────────
function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles = Array.from({ length: 46 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.3 + 0.4,
      a: Math.random() * 0.35 + 0.08,
      color: (["#818cf8","#6366f1","#67e8f9","#94a3b8"] as const)[Math.floor(Math.random()*4)],
    }));
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.a * 255).toString(16).padStart(2,"0");
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(129,140,248,${0.06*(1-dist/100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={canvasRef} style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}/>;
}

// ── 3D Rotating Cube Icon ─────────────────────────────────────────────────────
function Cube3D({ size=42, color="#7c3aed" }: { size?: number; color?: string }) {
  const [rot, setRot] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRot(r => r + 0.8), 30);
    return () => clearInterval(t);
  }, []);
  const r = rot * Math.PI / 180;
  const cos = Math.cos(r), sin = Math.sin(r);
  const project = (x: number, y: number, z: number): [number, number] => {
    const xr = x*cos - z*sin;
    const zr = x*sin + z*cos;
    const scale = 1 / (1 + zr*0.01 + 3);
    return [xr*scale*size*0.4 + size/2, y*scale*size*0.4 + size/2];
  };
  const v = 8;
  const verts: [number,number,number][] = [[-v,-v,-v],[v,-v,-v],[v,v,-v],[-v,v,-v],[-v,-v,v],[v,-v,v],[v,v,v],[-v,v,v]];
  const pts = verts.map(([x,y,z]) => project(x,y,z));
  const faces = [[0,1,2,3],[4,5,6,7],[0,1,5,4],[2,3,7,6],[0,3,7,4],[1,2,6,5]];
  return (
    <svg width={size} height={size} style={{display:"block"}}>
      {faces.map((f,i) => {
        const d = f.map((vi,fi) => `${fi===0?'M':'L'}${pts[vi][0].toFixed(1)},${pts[vi][1].toFixed(1)}`).join(' ')+'Z';
        return <path key={i} d={d} fill={color} fillOpacity={0.1+i*0.05} stroke={color} strokeWidth="0.8" strokeOpacity="0.6"/>;
      })}
    </svg>
  );
}

// ── Inline SVG Icons ──────────────────────────────────────────────────────────
const I = {
  back:       () => <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  team:       (c="#818cf8") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
  task:       (c="#22c55e") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>,
  chat:       (c="#38bdf8") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  clock:      (c="#f59e0b") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  money:      (c="#f59e0b") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 000 4h4a2 2 0 010 4H8"/><line x1="12" y1="6" x2="12" y2="8"/><line x1="12" y1="16" x2="12" y2="18"/></svg>,
  chart:      (c="#a855f7") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
  add:        (c="#fff") => <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  send:       (c="#fff") => <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  ai:         (c="#c084fc") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M12 2a2 2 0 012 2v2a2 2 0 01-2 2 2 2 0 01-2-2V4a2 2 0 012-2z"/><path d="M12 16a2 2 0 012 2v2a2 2 0 01-2 2 2 2 0 01-2-2v-2a2 2 0 012-2zM2 12a2 2 0 012-2h2a2 2 0 012 2 2 2 0 01-2 2H4a2 2 0 01-2-2zM16 12a2 2 0 012-2h2a2 2 0 012 2 2 2 0 01-2 2h-2a2 2 0 01-2-2z"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>,
  project:    (c="#c084fc") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>,
  leave:      (c="#f59e0b") => <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  pin:        (c="#ef4444") => <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  bell:       (c="#f59e0b") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
  hr:         (c="#f472b6") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  doc:        (c="#60a5fa") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  zap:        (c="#fbbf24") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  eye:        (c="#64748b") => <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  trash:      (c="#f87171") => <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>,
  check:      (c="#22c55e") => <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>,
  search:     (c="#64748b") => <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  star:       (c="#f59e0b") => <svg width={13} height={13} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1.5" strokeLinecap="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  gear:       (c="#34d399") => <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 005 15a1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 008.18 4.6 1.65 1.65 0 009 3.09V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  bolt:       (c="#34d399") => <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
};

// ── Types ──────────────────────────────────────────────────────────────────────
interface Employee { id: number; name: string; role: string; avatar: string; status: "present"|"absent"|"leave"; checkin: string; department: string; phone: string; tasks: number; salary: number; perf: number; }
interface Task { id: number|string; title: string; assignee: string; status: string; priority: string; project: string; due: string; tags: string[]; }
interface Message { id: number; sender: string; avatar: string; text: string; time: string; isMe: boolean; pinned: boolean; reactions: string[]; }
interface Expense { id: number; title: string; amount: number; category: string; date: string; approved: boolean; }
interface Project { id: number; name: string; progress: number; team: string[]; status: string; due: string; color: string; budget: number; spent: number; }
interface Doc { id: number; title: string; type: string; size: string; modified: string; owner: string; }
interface LeaveReq { id: number; name: string; type: string; from: string; to: string; status: string; days: number; }
interface Automation { id: number; key: string; name: string; desc: string; icon: string; color: string; enabled: boolean; freq: string; }
interface AutoLog { id: number; text: string; time: string; color: string; }

// ── Data ──────────────────────────────────────────────────────────────────────
const EMPLOYEES: Employee[] = [
  { id:1, name:"Rafiq Ahmed",   role:"Manager",    avatar:"RA", status:"present", checkin:"9:02 AM", department:"Management",  phone:"01711-123456", tasks:3, salary:45000, perf:92 },
  { id:2, name:"Sara Begum",    role:"Designer",   avatar:"SB", status:"present", checkin:"9:15 AM", department:"Creative",    phone:"01812-234567", tasks:5, salary:38000, perf:88 },
  { id:3, name:"Karim Mia",     role:"Developer",  avatar:"KM", status:"leave",   checkin:"—",       department:"Engineering", phone:"01911-345678", tasks:2, salary:52000, perf:95 },
  { id:4, name:"Mona Islam",    role:"Marketing",  avatar:"MI", status:"absent",  checkin:"—",       department:"Marketing",   phone:"01612-456789", tasks:1, salary:35000, perf:74 },
  { id:5, name:"Rahim Hossain", role:"Accountant", avatar:"RH", status:"present", checkin:"8:55 AM", department:"Finance",    phone:"01753-567890", tasks:4, salary:40000, perf:85 },
  { id:6, name:"Nadia Khatun",  role:"HR Officer", avatar:"NK", status:"present", checkin:"9:05 AM", department:"HR",         phone:"01855-678901", tasks:3, salary:36000, perf:90 },
];

const INIT_TASKS: Task[] = [
  { id:1, title:"Homepage redesign",        assignee:"Sara Begum",    status:"progress", priority:"high",   project:"Website",   due:"Jun 20", tags:["UI","Design"] },
  { id:2, title:"WhatsApp API integration", assignee:"Karim Mia",     status:"todo",     priority:"high",   project:"Backend",   due:"Jun 22", tags:["API"] },
  { id:3, title:"Monthly report",           assignee:"Rafiq Ahmed",   status:"done",     priority:"medium", project:"Finance",   due:"Jun 15", tags:["Report"] },
  { id:4, title:"Social media content",     assignee:"Mona Islam",    status:"progress", priority:"low",    project:"Marketing", due:"Jun 25", tags:["Content"] },
  { id:5, title:"Database optimization",    assignee:"Karim Mia",     status:"todo",     priority:"high",   project:"Backend",   due:"Jun 21", tags:["DB"] },
  { id:6, title:"Q2 financial audit",       assignee:"Rahim Hossain", status:"todo",     priority:"medium", project:"Finance",   due:"Jun 30", tags:["Audit"] },
  { id:7, title:"HR policy update",         assignee:"Nadia Khatun",  status:"progress", priority:"medium", project:"HR",        due:"Jun 28", tags:["Policy"] },
];

const INIT_MSGS: Message[] = [
  { id:1, sender:"Rafiq Ahmed", avatar:"RA", text:"আজকের meeting 3pm এ হবে সবাই থাকবেন 🏢", time:"10:30 AM", isMe:false, pinned:true,  reactions:["👍","👍","✅"] },
  { id:2, sender:"You",         avatar:"ME", text:"ঠিক আছে, আমি থাকবো ইনশাআল্লাহ",          time:"10:32 AM", isMe:true,  pinned:false, reactions:[] },
  { id:3, sender:"Sara Begum",  avatar:"SB", text:"Design file ready করেছি, দেখে দাও ✨",    time:"11:15 AM", isMe:false, pinned:false, reactions:["🔥","👀"] },
  { id:4, sender:"Karim Mia",   avatar:"KM", text:"API testing শেষ, staging এ push হয়েছে ✅", time:"11:45 AM", isMe:false, pinned:false, reactions:["👍"] },
  { id:5, sender:"Nadia Khatun",avatar:"NK", text:"সবার HR form জমা দেওয়ার শেষ তারিখ আজ!",  time:"12:00 PM", isMe:false, pinned:false, reactions:[] },
];

const INIT_EXPENSES: Expense[] = [
  { id:1, title:"Office Internet",    amount:2500, category:"Utility",   date:"Jun 10", approved:true  },
  { id:2, title:"Facebook Ads",       amount:8000, category:"Marketing", date:"Jun 12", approved:true  },
  { id:3, title:"Team Lunch",         amount:3200, category:"Misc",      date:"Jun 14", approved:false },
  { id:4, title:"Server Hosting",     amount:5000, category:"Tech",      date:"Jun 15", approved:true  },
  { id:5, title:"Office Supplies",    amount:1800, category:"Misc",      date:"Jun 16", approved:false },
];

const PROJECTS: Project[] = [
  { id:1, name:"Website Redesign", progress:68, team:["RA","SB"],  status:"active",   due:"Jun 30", color:"#818cf8", budget:150000, spent:92000 },
  { id:2, name:"Mobile App",       progress:32, team:["KM","SB"],  status:"active",   due:"Jul 15", color:"#22c55e", budget:200000, spent:58000 },
  { id:3, name:"Q2 Marketing",     progress:90, team:["MI","RA"],  status:"review",   due:"Jun 20", color:"#f59e0b", budget:80000,  spent:71000 },
  { id:4, name:"Finance Audit",    progress:15, team:["RH"],       status:"planning", due:"Jun 30", color:"#f87171", budget:50000,  spent:7000  },
];

const INIT_DOCS: Doc[] = [
  { id:1, title:"Company Policy 2026",   type:"PDF",  size:"2.4 MB", modified:"Jun 14", owner:"Rafiq Ahmed"   },
  { id:2, title:"Q1 Financial Report",   type:"XLSX", size:"1.1 MB", modified:"Jun 10", owner:"Rahim Hossain" },
  { id:3, title:"Website Design Brief",  type:"PDF",  size:"5.8 MB", modified:"Jun 15", owner:"Sara Begum"    },
  { id:4, title:"Employee Handbook",     type:"DOCX", size:"890 KB", modified:"Jun 08", owner:"Nadia Khatun"  },
  { id:5, title:"API Documentation",     type:"MD",   size:"340 KB", modified:"Jun 16", owner:"Karim Mia"     },
];

const NOTIFICATIONS = [
  { id:1, type:"task",    text:"Homepage redesign deadline আজ!",       time:"2h ago",  read:false, urgent:true  },
  { id:2, type:"finance", text:"Team Lunch expense অনুমোদন প্রয়োজন",  time:"3h ago",  read:false, urgent:false },
  { id:3, type:"hr",      text:"Karim Mia-র leave request এসেছে",     time:"5h ago",  read:true,  urgent:false },
  { id:4, type:"chat",    text:"Sara Begum design file পাঠিয়েছেন",    time:"6h ago",  read:true,  urgent:false },
  { id:5, type:"system",  text:"Monthly backup সম্পন্ন হয়েছে ✅",       time:"1d ago",  read:true,  urgent:false },
];

const LEAVE_REQUESTS: LeaveReq[] = [
  { id:1, name:"Karim Mia",    type:"Sick Leave",    from:"Jun 18", to:"Jun 19", status:"pending", days:2 },
  { id:2, name:"Mona Islam",   type:"Annual Leave",  from:"Jun 25", to:"Jun 28", status:"pending", days:4 },
  { id:3, name:"Sara Begum",   type:"Personal Leave",from:"Jun 20", to:"Jun 20", status:"approved",days:1 },
];

const AI_INSIGHTS = [
  { text:"Sara Begum সবচেয়ে বেশি task সময়মতো শেষ করে — এই মাসে ৯৫% on-time rate",   icon:"🌟", color:"#f59e0b" },
  { text:"Website project বাজেটের ৬১% শেষ হয়েছে, কিন্তু progress মাত্র ৬৮%",        icon:"⚠️", color:"#f87171" },
  { text:"Marketing বাজেটের প্রায় ৮৯% খরচ হয়ে গেছে — পরের মাসে সতর্ক থাকুন",     icon:"💡", color:"#a855f7" },
  { text:"Team attendance এই সপ্তাহে ৮৩% — মঙ্গলবার সবচেয়ে কম উপস্থিতি",          icon:"📊", color:"#38bdf8" },
];

const AUTOMATIONS_INIT: Automation[] = [
  { id:1, key:"expenseApproval", name:"Smart Expense Auto-Approval", desc:"৳২,০০০-এর কম ও পরিচিত category-র expense নিজে থেকে approve করে দেয়, manual অপেক্ষা লাগে না", icon:"💸", color:"#22c55e", enabled:true, freq:"Real-time" },
  { id:2, key:"budgetGuard",     name:"Budget Guard",                desc:"কোনো বাজেট ছাড়িয়ে গেলে সাথে সাথে Finance team-কে alert পাঠায়",                              icon:"🛡️", color:"#f59e0b", enabled:true, freq:"Real-time" },
  { id:3, key:"taskReminder",    name:"Overdue Task Reminder",       desc:"High-priority কাজ আটকে থাকলে assignee ও manager-কে automatic reminder পাঠায়",                icon:"⏰", color:"#f87171", enabled:true, freq:"প্রতি ৩০ মিনিটে" },
  { id:4, key:"workloadBalance", name:"Workload Balancer",           desc:"কার কাজের চাপ বেশি-কম বুঝে নিজে থেকে task পুনর্বণ্টনের পরামর্শ দেয়",                          icon:"⚖️", color:"#818cf8", enabled:true, freq:"প্রতি ঘণ্টায়" },
  { id:5, key:"leaveConflict",   name:"Leave Conflict Detector",     desc:"একসাথে অনেকে ছুটি নিলে automatic flag করে HR-কে জানায়",                                      icon:"🌴", color:"#f472b6", enabled:true, freq:"Real-time" },
  { id:6, key:"dailyReport",     name:"Daily Report Generator",      desc:"দিনের শেষে সব data থেকে নিজে থেকে summary report বানিয়ে Docs-এ জমা করে",                       icon:"📄", color:"#60a5fa", enabled:true, freq:"প্রতিদিন রাত ৮টা" },
  { id:7, key:"backup",          name:"Auto Backup & Security Scan", desc:"সব office data নিয়মিত backup করে এবং security check চালায়",                                   icon:"🔒", color:"#a855f7", enabled:true, freq:"প্রতি ৬ ঘণ্টায়" },
];

const INIT_AUTOLOG: AutoLog[] = [
  { id:1, text:"✅ Auto-approved: \"Office Internet\" (৳2,500)",                                         time:"9:02 AM",  color:"#22c55e" },
  { id:2, text:"⏰ Reminder পাঠানো হয়েছে Karim Mia-কে: \"WhatsApp API integration\"",                   time:"9:30 AM",  color:"#f87171" },
  { id:3, text:"📄 Daily Report — Jun 15.pdf স্বয়ংক্রিয়ভাবে তৈরি হয়ে Docs-এ সংরক্ষিত হয়েছে",          time:"8:00 PM",  color:"#60a5fa" },
  { id:4, text:"🔒 Nightly backup ও security scan সম্পন্ন হয়েছে",                                       time:"3:00 AM",  color:"#a855f7" },
];

const TABS = [
  { k:"overview",  l:"Overview",   ico:(a: boolean) => I.chart(a?"#a855f7":"#475569")   },
  { k:"ai",        l:"AI Center",  ico:(a: boolean) => I.ai(a?"#c084fc":"#475569")      },
  { k:"automation",l:"Automation", ico:(a: boolean) => I.gear(a?"#34d399":"#475569")    },
  { k:"team",      l:"Team",       ico:(a: boolean) => I.team(a?"#818cf8":"#475569")    },
  { k:"tasks",     l:"Tasks",      ico:(a: boolean) => I.task(a?"#22c55e":"#475569")    },
  { k:"projects",  l:"Projects",   ico:(a: boolean) => I.project(a?"#c084fc":"#475569") },
  { k:"chat",      l:"Chat",       ico:(a: boolean) => I.chat(a?"#38bdf8":"#475569")    },
  { k:"hr",        l:"HR",         ico:(a: boolean) => I.hr(a?"#f472b6":"#475569")      },
  { k:"attendance",l:"Attendance", ico:(a: boolean) => I.clock(a?"#f59e0b":"#475569")   },
  { k:"expenses",  l:"Expenses",   ico:(a: boolean) => I.money(a?"#f59e0b":"#475569")   },
  { k:"docs",      l:"Docs",       ico:(a: boolean) => I.doc(a?"#60a5fa":"#475569")     },
];

const priorityMeta: Record<string,{c:string;bg:string}> = {
  high:   { c:"#f87171", bg:"rgba(248,113,113,.12)" },
  medium: { c:"#f59e0b", bg:"rgba(245,158,11,.12)"  },
  low:    { c:"#22c55e", bg:"rgba(34,197,94,.12)"   },
};
const statusMeta: Record<string,{c:string;l:string}> = {
  present: { c:"#22c55e", l:"Present"  },
  absent:  { c:"#f87171", l:"Absent"   },
  leave:   { c:"#f59e0b", l:"On Leave" },
};
const avatarColors: Record<string,string> = { RA:"#7c3aed", SB:"#e1306c", KM:"#22c55e", MI:"#f59e0b", RH:"#38bdf8", NK:"#f472b6", ME:"#818cf8" };

function Avatar({ code, size=32, ring=false, pulse=false }: { code: string; size?: number; ring?: boolean; pulse?: boolean }) {
  return (
    <div style={{ position:"relative", flexShrink:0 }}>
      <div style={{ width:size, height:size, borderRadius:"50%", background:`linear-gradient(135deg,${avatarColors[code]||"#475569"},${avatarColors[code]||"#475569"}99)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*.33, fontWeight:800, color:"#fff", border: ring ? `2px solid ${avatarColors[code]||"#475569"}` : "none", boxShadow: ring ? `0 0 12px ${avatarColors[code]||"#475569"}50` : "none" }}>
        {code}
      </div>
      {pulse && <div style={{ position:"absolute", inset:-3, borderRadius:"50%", border:`2px solid ${avatarColors[code]||"#475569"}`, animation:"avatarPulse 2s ease-in-out infinite", pointerEvents:"none" }}/>}
    </div>
  );
}

function ProgressBar({ value, color="#818cf8", height=6, glow=true }: { value: number; color?: string; height?: number; glow?: boolean }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(()=>setW(value),200); return ()=>clearTimeout(t); }, [value]);
  return (
    <div style={{ height, background:"rgba(255,255,255,.06)", borderRadius:height, overflow:"hidden", position:"relative" }}>
      <div style={{ height:"100%", width:`${w}%`, background:`linear-gradient(90deg,${color}cc,${color})`, borderRadius:height, transition:"width 1.2s cubic-bezier(.4,0,.2,1)", boxShadow: glow ? `0 0 12px ${color}60` : "none" }}/>
    </div>
  );
}

function Badge({ children, color="#818cf8", size="sm" }: { children: React.ReactNode; color?: string; size?: string }) {
  const pad = size==="sm" ? "2px 8px" : "4px 12px";
  const fs = size==="sm" ? 9 : 11;
  return <span style={{ background:color+"18", color, border:`1px solid ${color}30`, borderRadius:20, padding:pad, fontSize:fs, fontWeight:700, whiteSpace:"nowrap" }}>{children}</span>;
}

function StatCard({ label, val, sub, color, icon, delta, delay=0 }: { label: string; val: string|number; sub?: string; color: string; icon: string; delta?: number; delay?: number }) {
  return (
    <div style={{ background:"rgba(15,20,34,.88)", border:`1px solid ${color}22`, borderRadius:14, padding:"14px 15px", display:"flex", alignItems:"center", gap:12, animation:`stepIn .4s ease ${delay}s both`, transition:"border-color .3s,transform .2s", cursor:"default", boxShadow:"0 1px 0 rgba(255,255,255,.04) inset, 0 10px 30px -8px rgba(0,0,0,.55)" }}
      onMouseEnter={ev=>{(ev.currentTarget as HTMLElement).style.borderColor=color+"55";(ev.currentTarget as HTMLElement).style.transform="translateY(-3px) scale(1.01)"}}
      onMouseLeave={ev=>{(ev.currentTarget as HTMLElement).style.borderColor=color+"22";(ev.currentTarget as HTMLElement).style.transform="translateY(0) scale(1)"}}>
      <div style={{ width:44, height:44, borderRadius:12, background:color+"14", border:`1px solid ${color}28`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:19 }}>{icon}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:22, fontWeight:800, color, lineHeight:1, fontFamily:"'JetBrains Mono',monospace", fontVariantNumeric:"tabular-nums" }}>{val}</div>
        <div style={{ fontSize:11, color:"#94a3b8", marginTop:4, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", fontWeight:500 }}>{label}</div>
        {sub && <div style={{ fontSize:9, color:"#475569", marginTop:1 }}>{sub}</div>}
      </div>
      {delta !== undefined && <div style={{ fontSize:10, fontWeight:700, color: delta>0?"#34d399":"#f87171", background: delta>0?"rgba(52,211,153,.1)":"rgba(248,113,113,.1)", borderRadius:7, padding:"2px 7px", fontFamily:"'JetBrains Mono',monospace" }}>{delta>0?"+":""}{delta}%</div>}
    </div>
  );
}

function Toggle({ checked, onChange, color="#22c55e" }: { checked: boolean; onChange: () => void; color?: string }) {
  return (
    <div onClick={onChange} role="switch" aria-checked={checked} style={{ width:40, height:22, borderRadius:20, background: checked ? color+"30" : "rgba(255,255,255,.08)", border:`1px solid ${checked?color:"rgba(255,255,255,.15)"}`, position:"relative", cursor:"pointer", transition:"all .25s", flexShrink:0 }}>
      <div style={{ width:16, height:16, borderRadius:"50%", background: checked?color:"#475569", position:"absolute", top:2, left: checked?20:2, transition:"left .25s ease, background .25s", boxShadow: checked?`0 0 8px ${color}`:"none" }}/>
    </div>
  );
}

function AutomationCore({ active=true, size=64 }: { active?: boolean; size?: number }) {
  return (
    <div style={{ position:"relative", width:size, height:size, flexShrink:0, perspective:600 }}>
      <div style={{ position:"absolute", inset:0, transformStyle:"preserve-3d", animation: active ? "coreSpinY 7s linear infinite" : "none" }}>
        <div style={{ position:"absolute", inset:5, border:"2px solid #34d399", borderRadius:"50%", boxShadow:"0 0 14px rgba(52,211,153,.5)", transform:"rotateX(72deg)" }}/>
        <div style={{ position:"absolute", inset:5, border:"2px solid #38bdf8", borderRadius:"50%", boxShadow:"0 0 14px rgba(56,189,248,.5)", transform:"rotateX(72deg) rotateZ(60deg)" }}/>
        <div style={{ position:"absolute", inset:5, border:"2px solid #c084fc", borderRadius:"50%", boxShadow:"0 0 14px rgba(192,132,252,.5)", transform:"rotateX(72deg) rotateZ(120deg)" }}/>
      </div>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ width:size*0.34, height:size*0.34, borderRadius:"50%", background:"radial-gradient(circle,#ecfdf5,#34d399)", boxShadow: active ? "0 0 20px #34d399, 0 0 38px rgba(52,211,153,.55)" : "0 0 8px rgba(71,85,105,.4)", animation: active ? "pulse 1.8s ease-in-out infinite" : "none" }}/>
      </div>
    </div>
  );
}

function FlowPipeline() {
  const nodes = [
    { id:"tasks",    x:42,  y:96,  label:"Tasks",     color:"#22c55e", icon:"✅" },
    { id:"core",     x:225, y:48,  label:"AI Engine", color:"#34d399", icon:"🤖" },
    { id:"expenses", x:418, y:24,  label:"Expenses",  color:"#f59e0b", icon:"💰" },
    { id:"hr",       x:418, y:96,  label:"HR",        color:"#f472b6", icon:"👥" },
    { id:"docs",     x:418, y:168, label:"Docs",      color:"#60a5fa", icon:"📄" },
  ];
  const paths = [
    { d:"M68,96 C130,96 155,58 196,50",   dur:"3.2s" },
    { d:"M255,46 C300,32 360,26 390,24",  dur:"2.4s" },
    { d:"M252,52 C310,68 365,84 390,93",  dur:"2.8s" },
    { d:"M248,58 C300,100 355,148 390,162", dur:"3.6s" },
  ];
  return (
    <svg viewBox="0 0 460 196" style={{ width:"100%", height:165, display:"block" }}>
      {paths.map((p,i) => (
        <g key={i}>
          <path d={p.d} fill="none" stroke="rgba(129,140,248,.22)" strokeWidth="1.5" strokeDasharray="3 5"/>
          <circle r="3.4" fill="#34d399">
            <animateMotion dur={p.dur} repeatCount="indefinite" path={p.d}/>
          </circle>
        </g>
      ))}
      {nodes.map(n => (
        <g key={n.id} transform={`translate(${n.x},${n.y})`}>
          <circle r="23" fill={n.color+"1c"} stroke={n.color} strokeWidth="1.4"/>
          <text textAnchor="middle" dy="6" fontSize="16">{n.icon}</text>
          <text textAnchor="middle" dy="37" fontSize="9.5" fontWeight="700" fill="#94a3b8">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

function AICenter({ employees, tasks, projects, expenses }: { employees: Employee[]; tasks: Task[]; projects: Project[]; expenses: Expense[] }) {
  const [msgs, setMsgs] = useState([
    { role:"assistant", text:"আমি BizSathi AI — আপনার অফিসের সব কাজের AI সহকারী। আমি এখানে আপনার team, tasks, projects, finances সব বিষয়ে সাহায্য করতে পারি। কী জানতে চান?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [dots, setDots] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) {
      const t = setInterval(() => setDots(d => (d+1)%4), 400);
      return () => clearInterval(t);
    }
  }, [loading]);

  useEffect(() => { if (ref.current) ref.current.scrollTo(0,99999); }, [msgs]);

  const context = `Current date: ${new Date().toLocaleDateString('bn-BD')}.
Employees (${employees.length}): ${employees.map(e=>`${e.name} (${e.role}, ${e.status})`).join(", ")}.
Active tasks: ${tasks.filter(t=>t.status!=="done").length} open, ${tasks.filter(t=>t.status==="done").length} done.
Projects: ${projects.map(p=>`${p.name} ${p.progress}% done`).join(", ")}.
Monthly expenses: ৳${expenses.reduce((s,e)=>s+e.amount,0).toLocaleString()}.
Present today: ${employees.filter(e=>e.status==="present").length}/${employees.length}.`;

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setMsgs(m => [...m, { role:"user", text:userMsg }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json", "x-api-key":"", "anthropic-version":"2023-06-01" },
        body: JSON.stringify({
          model:"claude-sonnet-4-5",
          max_tokens:1000,
          system:`আপনি একটি স্মার্ট অফিস AI assistant। নিচের office data ব্যবহার করে বাংলায় সংক্ষিপ্ত ও কার্যকর উত্তর দিন:\n${context}`,
          messages:[
            ...msgs.filter((_m,mi) => mi > 0).slice(-6).map(m=>({ role:m.role, content:m.text })),
            { role:"user", content:userMsg }
          ]
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "দুঃখিত, উত্তর দিতে পারছি না।";
      setMsgs(m => [...m, { role:"assistant", text:reply }]);
    } catch {
      setMsgs(m => [...m, { role:"assistant", text:"সংযোগ সমস্যা। আবার চেষ্টা করুন।" }]);
    }
    setLoading(false);
  };

  const quickPrompts = [
    "আজকের summary দাও","কোন task গুলো দেরি হচ্ছে?","এই মাসে কত খরচ হয়েছে?","সবচেয়ে ভালো performer কে?","আগামীকালের কী কী করার আছে?"
  ];

  const Sc = {
    card: { background:"rgba(15,20,34,.88)", border:"1px solid rgba(255,255,255,.07)", borderRadius:14, padding:"14px 15px", boxShadow:"0 1px 0 rgba(255,255,255,.04) inset, 0 10px 30px -8px rgba(0,0,0,.55)" },
  };

  return (
    <div style={{ animation:"fadeSlide .35s ease" }}>
      <div style={{ ...Sc.card, marginBottom:12, background:"linear-gradient(135deg,rgba(192,132,252,.12),rgba(124,58,237,.06))", border:"1px solid rgba(192,132,252,.2)", display:"flex", gap:12, alignItems:"center" }}>
        <div style={{ width:44, height:44, borderRadius:14, background:"linear-gradient(135deg,#7c3aed,#c084fc)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, animation:"glow 2s ease-in-out infinite" }}>🤖</div>
        <div>
          <div style={{ fontWeight:800, fontSize:14, color:"#c084fc" }}>BizSathi AI Assistant</div>
          <div style={{ fontSize:11, color:"#7c3aed", marginTop:2 }}>আপনার পুরো অফিস সম্পর্কে জানে • সব data real-time</div>
        </div>
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:5 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 8px #22c55e", animation:"pulse 2s ease infinite" }}/>
          <span style={{ fontSize:10, color:"#22c55e", fontWeight:700 }}>Online</span>
        </div>
      </div>

      <div style={{ ...Sc.card, marginBottom:12 }}>
        <div style={{ fontSize:12, fontWeight:700, color:"#c084fc", marginBottom:10, display:"flex", alignItems:"center", gap:6 }}>{I.zap("#fbbf24")} AI Smart Insights</div>
        <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
          {AI_INSIGHTS.map((ins,i) => (
            <div key={i} style={{ display:"flex", gap:10, padding:"9px 11px", background:ins.color+"0a", border:`1px solid ${ins.color}20`, borderRadius:10, animation:`stepIn .3s ease ${i*.08}s both` }}>
              <span style={{ fontSize:16, flexShrink:0 }}>{ins.icon}</span>
              <span style={{ fontSize:12, color:"#cbd5e1", lineHeight:1.5 }}>{ins.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...Sc.card }}>
        <div ref={ref} style={{ height:300, overflowY:"auto", display:"flex", flexDirection:"column", gap:10, marginBottom:12, paddingRight:4 }}>
          {msgs.map((m,i) => (
            <div key={i} style={{ display:"flex", gap:9, flexDirection:m.role==="user"?"row-reverse":"row", animation:`stepIn .25s ease both` }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:m.role==="user"?"linear-gradient(135deg,#7c3aed,#4f46e5)":"linear-gradient(135deg,#c084fc,#7c3aed)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, flexShrink:0 }}>{m.role==="user"?"👤":"🤖"}</div>
              <div style={{ maxWidth:"80%", background:m.role==="user"?"linear-gradient(135deg,#7c3aed,#4f46e5)":"rgba(26,37,64,.9)", padding:"10px 13px", borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px", fontSize:12, lineHeight:1.6, color:"#e2e8f0", border:"1px solid rgba(255,255,255,.06)" }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display:"flex", gap:9 }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:"linear-gradient(135deg,#c084fc,#7c3aed)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>🤖</div>
              <div style={{ background:"rgba(26,37,64,.9)", padding:"10px 13px", borderRadius:"14px 14px 14px 4px", border:"1px solid rgba(255,255,255,.06)" }}>
                <span style={{ fontSize:12, color:"#c084fc" }}>{"ভাবছি"+".".repeat(dots)}</span>
              </div>
            </div>
          )}
        </div>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:9 }}>
          {quickPrompts.map((q,i) => (
            <button key={i} onClick={()=>{ setInput(q); }} style={{ background:"rgba(192,132,252,.08)", border:"1px solid rgba(192,132,252,.2)", color:"#c084fc", borderRadius:20, padding:"4px 11px", fontSize:10, cursor:"pointer", transition:"all .2s", fontFamily:"inherit" }}
              onMouseEnter={ev=>{(ev.currentTarget as HTMLElement).style.background="rgba(192,132,252,.18)"}}
              onMouseLeave={ev=>{(ev.currentTarget as HTMLElement).style.background="rgba(192,132,252,.08)"}}>
              {q}
            </button>
          ))}
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="AI-কে যা জিজ্ঞেস করতে চান লিখুন..." style={{ flex:1, background:"rgba(8,13,26,.9)", border:"1px solid rgba(255,255,255,.1)", borderRadius:10, color:"#e2e8f0", padding:"10px 13px", fontSize:12, outline:"none", fontFamily:"inherit" }}/>
          <button onClick={send} disabled={loading} style={{ background:"linear-gradient(135deg,#7c3aed,#c084fc)", color:"#fff", border:"none", borderRadius:10, padding:"10px 16px", cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontSize:12, fontWeight:700, opacity:loading?.6:1 }}>{I.send()} জিজ্ঞেস করুন</button>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function BusinessSuite({ onBack }: { onBack?: () => void }) {
  const [tab, setTab]           = useState("overview");
  const [tasks, setTasks]       = useState<Task[]>(INIT_TASKS);
  const [msgs, setMsgs]         = useState<Message[]>(INIT_MSGS);
  const [expenses, setExpenses] = useState<Expense[]>(INIT_EXPENSES);
  const [chatInput, setChatInput] = useState("");
  const [newTask, setNewTask]   = useState({ title:"", assignee:"", priority:"medium", project:"", tags:"" });
  const [newExp, setNewExp]     = useState({ title:"", amount:"", category:"Misc" });
  const [toastMsg, setToastMsg] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQ, setSearchQ]   = useState("");
  const [leaveReqs, setLeaveReqs] = useState<LeaveReq[]>(LEAVE_REQUESTS);
  const [docs, setDocs]         = useState<Doc[]>(INIT_DOCS);
  const [time, setTime]         = useState(new Date());
  const [automations, setAutomations] = useState<Automation[]>(AUTOMATIONS_INIT);
  const [autoLog, setAutoLog]   = useState<AutoLog[]>(INIT_AUTOLOG);
  const [autoPilot, setAutoPilot] = useState(true);
  const [autoStats, setAutoStats] = useState({ runsToday: INIT_AUTOLOG.length, timeSaved: 42 });
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => { const t = setInterval(()=>setTime(new Date()),1000); return ()=>clearInterval(t); }, []);

  const T = useCallback((m: string) => { setToastMsg(m); setTimeout(()=>setToastMsg(""),2800); }, []);

  const sendChat = () => {
    if (!chatInput.trim()) return;
    setMsgs(p => [...p, { id:Date.now(), sender:"You", avatar:"ME", text:chatInput, time:"Now", isMe:true, pinned:false, reactions:[] }]);
    setChatInput("");
    setTimeout(()=>{ if (chatRef.current) chatRef.current.scrollTo(0,99999); },50);
  };

  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks(p => [...p, { id:Date.now(), ...newTask, status:"todo", due:"TBD", tags: newTask.tags ? newTask.tags.split(",").map(t=>t.trim()) : [] }]);
    setNewTask({ title:"", assignee:"", priority:"medium", project:"", tags:"" });
    T("✅ Task যোগ হয়েছে!");
  };

  const moveTask = (id: number|string, status: string) => { setTasks(p => p.map(t => t.id===id ? {...t,status} : t)); T("Task আপডেট হয়েছে"); };
  const deleteTask = (id: number|string) => { setTasks(p => p.filter(t => t.id!==id)); T("Task মুছে গেছে"); };

  const addExp = () => {
    if (!newExp.title || !newExp.amount) return;
    setExpenses(p => [{ id:Date.now(), ...newExp, amount:Number(newExp.amount), date:"Today", approved:false }, ...p]);
    setNewExp({ title:"", amount:"", category:"Misc" });
    T("✅ Expense যোগ হয়েছে!");
  };
  const approveExp = (id: number) => { setExpenses(p=>p.map(e=>e.id===id?{...e,approved:true}:e)); T("✅ Expense অনুমোদন হয়েছে"); };

  const handleLeave = (id: number, action: string) => {
    setLeaveReqs(p=>p.map(r=>r.id===id?{...r,status:action}:r));
    T(action==="approved" ? "✅ Leave অনুমোদন হয়েছে" : "❌ Leave বাতিল হয়েছে");
  };

  const totalExp   = expenses.reduce((s,e)=>s+e.amount,0);
  const unreadNotif = NOTIFICATIONS.filter(n=>!n.read).length;
  const presentCount = EMPLOYEES.filter(e=>e.status==="present").length;
  const activeTasks  = tasks.filter(t=>t.status!=="done").length;
  const doneTasks    = tasks.filter(t=>t.status==="done").length;

  const addLog = useCallback((text: string, color="#34d399") => {
    setAutoLog(p => [{ id:Date.now()+Math.random(), text, time:new Date().toLocaleTimeString("bn-BD",{hour:"2-digit",minute:"2-digit"}), color }, ...p].slice(0,40));
  }, []);

  const toggleAutomation = (id: number) => setAutomations(p => p.map(a => a.id===id ? {...a,enabled:!a.enabled} : a));

  const runAutomationCycle = useCallback((manual=false) => {
    const isOn = (key: string) => automations.find(a=>a.key===key)?.enabled;
    const candidates: (() => void)[] = [];

    if (isOn("expenseApproval")) {
      const target = expenses.find(e=>!e.approved && e.amount<=2000);
      if (target) candidates.push(() => {
        setExpenses(p=>p.map(e=>e.id===target.id?{...e,approved:true}:e));
        addLog(`✅ Auto-approved: "${target.title}" (৳${target.amount.toLocaleString()})`, "#22c55e");
      });
    }
    if (isOn("budgetGuard") && totalExp>25000) {
      candidates.push(() => addLog("🚨 বাজেট ছাড়িয়ে গেছে — Finance টিমকে instant alert পাঠানো হয়েছে", "#f59e0b"));
    }
    if (isOn("taskReminder")) {
      const high = tasks.filter(t=>t.priority==="high" && t.status!=="done");
      if (high.length) candidates.push(() => {
        const pick = high[Math.floor(Math.random()*high.length)];
        addLog(`⏰ Reminder পাঠানো হয়েছে ${pick.assignee}-কে: "${pick.title}"`, "#f87171");
      });
    }
    if (isOn("workloadBalance")) {
      candidates.push(() => {
        const sorted = [...EMPLOYEES].sort((a,b)=>b.tasks-a.tasks);
        addLog(`⚖️ Workload check: ${sorted[0].name} সবচেয়ে busy (${sorted[0].tasks} tasks) — rebalance suggested`, "#818cf8");
      });
    }
    if (isOn("leaveConflict")) {
      const pending = leaveReqs.filter(r=>r.status==="pending");
      if (pending.length>=1) candidates.push(() => addLog(`🌴 ${pending.length}টি ছুটির আবেদন review-এর জন্য HR-কে flag করা হয়েছে`, "#f472b6"));
    }
    if (isOn("dailyReport")) {
      candidates.push(() => {
        const stamp = time.toLocaleDateString("en-GB",{ day:"2-digit", month:"short" });
        setDocs(p=>[{ id:Date.now(), title:`Auto Report — ${stamp}.pdf`, type:"PDF", size:"1.1 MB", modified:"এখনই", owner:"AI Automation" }, ...p]);
        addLog("📄 নতুন Report স্বয়ংক্রিয়ভাবে তৈরি হয়ে Docs-এ যুক্ত হয়েছে", "#60a5fa");
      });
    }
    if (isOn("backup")) {
      candidates.push(() => addLog("🔒 Backup ও security scan সম্পন্ন হয়েছে", "#a855f7"));
    }

    if (candidates.length) {
      candidates[Math.floor(Math.random()*candidates.length)]();
      setAutoStats(s => ({ runsToday:s.runsToday+1, timeSaved:s.timeSaved+Math.floor(Math.random()*4)+2 }));
      if (manual) T("⚡ Automation চালানো হলো");
    } else if (manual) {
      T("এই মুহূর্তে চালানোর মতো কোনো automation নেই");
    }
  }, [automations, expenses, tasks, leaveReqs, totalExp, time, addLog, T]);

  useEffect(() => {
    if (!autoPilot) return;
    const t = setInterval(() => runAutomationCycle(false), 16000);
    return () => clearInterval(t);
  }, [autoPilot, runAutomationCycle]);

  const taskCols = [
    { key:"todo",     label:"To Do",      color:"#94a3b8", emoji:"📋" },
    { key:"progress", label:"In Progress", color:"#38bdf8", emoji:"⚡" },
    { key:"done",     label:"Done",        color:"#22c55e", emoji:"✅" },
  ];

  const docTypeColor: Record<string,string> = { PDF:"#f87171", XLSX:"#22c55e", DOCX:"#38bdf8", MD:"#a855f7" };

  const S = {
    page: { fontFamily:"'Inter',-apple-system,'Segoe UI',sans-serif", background:"#05070d", minHeight:"100vh", color:"#e2e8f0" } as React.CSSProperties,
    card: { background:"rgba(15,20,34,.88)", border:"1px solid rgba(255,255,255,.07)", borderRadius:14, padding:"15px", backdropFilter:"blur(10px)", boxShadow:"0 1px 0 rgba(255,255,255,.04) inset, 0 10px 30px -8px rgba(0,0,0,.55)" } as React.CSSProperties,
    inp:  { background:"rgba(7,11,21,.9)", border:"1px solid rgba(255,255,255,.09)", borderRadius:9, color:"#e2e8f0", padding:"10px 13px", fontSize:13, outline:"none", width:"100%", boxSizing:"border-box" as const, fontFamily:"inherit", transition:"border-color .2s" } as React.CSSProperties,
    btn:  (bg="linear-gradient(135deg,#6d5ef0,#4f46e5)") => ({ background:bg, color:"#fff", border:"none", borderRadius:9, padding:"10px 15px", fontSize:12, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:6, whiteSpace:"nowrap" as const, fontFamily:"inherit", transition:"transform .15s,box-shadow .15s", boxShadow:"0 4px 14px -4px rgba(0,0,0,.5)" }) as React.CSSProperties,
    sel:  { background:"rgba(7,11,21,.9)", border:"1px solid rgba(255,255,255,.09)", borderRadius:9, color:"#e2e8f0", padding:"10px 13px", fontSize:12, outline:"none", fontFamily:"inherit" } as React.CSSProperties,
  };

  const filteredTasks = tasks.filter(t => searchQ ? t.title.toLowerCase().includes(searchQ.toLowerCase()) || t.assignee.toLowerCase().includes(searchQ.toLowerCase()) : true);

  return (
    <div style={S.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');
        @keyframes fadeSlide{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:translateX(0)}}
        @keyframes stepIn{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.05)}}
        @keyframes glow{0%,100%{box-shadow:0 0 20px rgba(124,58,237,.35)}50%{box-shadow:0 0 40px rgba(124,58,237,.7),0 0 70px rgba(6,182,212,.25)}}
        @keyframes avatarPulse{0%,100%{opacity:.6;transform:scale(1)}50%{opacity:0;transform:scale(1.5)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin3d{from{transform:rotateY(0deg)}to{transform:rotateY(360deg)}}
        @keyframes floatUp{0%{transform:translateY(0)}50%{transform:translateY(-6px)}100%{transform:translateY(0)}}
        @keyframes coreSpinY{from{transform:rotateY(0deg)}to{transform:rotateY(360deg)}}
        ::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(129,140,248,.3);border-radius:2px}
        input:focus{border-color:rgba(129,140,248,.6) !important;box-shadow:0 0 0 3px rgba(129,140,248,.1) !important}
        button:active{transform:scale(.97) !important}
      `}</style>

      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
        <Particles/>
        <div style={{ position:"absolute", width:700, height:700, borderRadius:"50%", background:"radial-gradient(circle,rgba(124,58,237,.07),transparent 65%)", top:-200, left:-200 }}/>
        <div style={{ position:"absolute", width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(6,182,212,.05),transparent 65%)", bottom:-100, right:-100 }}/>
        <div style={{ position:"absolute", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(34,197,94,.04),transparent 65%)", top:"40%", left:"50%" }}/>
      </div>

      {toastMsg && <div style={{ position:"fixed", top:16, left:"50%", transform:"translateX(-50%)", background:"linear-gradient(135deg,#14532d,#166534)", color:"#bbf7d0", border:"1px solid #16a34a", borderRadius:12, padding:"10px 20px", fontSize:13, fontWeight:700, zIndex:999, whiteSpace:"nowrap", animation:"toastIn .3s ease", boxShadow:"0 8px 32px rgba(0,0,0,.6)" }}>{toastMsg}</div>}

      {/* Header */}
      <div style={{ position:"relative", zIndex:20, background:"linear-gradient(135deg,rgba(15,23,42,.97),rgba(26,18,80,.95))", borderBottom:"1px solid rgba(255,255,255,.07)", padding:"12px 18px", display:"flex", alignItems:"center", gap:12, backdropFilter:"blur(20px)" }}>
        {onBack && <button onClick={onBack} style={{ background:"rgba(255,255,255,.06)", border:"1px solid rgba(255,255,255,.1)", borderRadius:8, color:"#94a3b8", cursor:"pointer", padding:"7px 11px", fontSize:11, display:"flex", alignItems:"center", gap:4, fontFamily:"inherit" }}>{I.back()} Back</button>}

        <div style={{ animation:"floatUp 4s ease-in-out infinite" }}><Cube3D size={40} color="#818cf8"/></div>

        <div>
          <div style={{ display:"flex", alignItems:"baseline", gap:7 }}>
            <span style={{ fontWeight:800, fontSize:17, background:"linear-gradient(90deg,#a5b4fc,#818cf8)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", letterSpacing:"-.4px" }}>Velqo AI</span>
            <span style={{ fontSize:10, fontWeight:800, color:"#0a0e1a", background:"linear-gradient(135deg,#67e8f9,#818cf8)", borderRadius:6, padding:"1px 6px", letterSpacing:".02em" }}>Business Suite</span>
          </div>
          <div style={{ fontSize:10, color:"#475569", marginTop:2, fontWeight:500 }}>সম্পূর্ণ অফিস ম্যানেজমেন্ট, এক জায়গায় · Enterprise Workspace</div>
        </div>

        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#a5b4fc", fontFamily:"'JetBrains Mono',monospace", fontVariantNumeric:"tabular-nums", background:"rgba(129,140,248,.08)", border:"1px solid rgba(129,140,248,.2)", borderRadius:8, padding:"5px 10px" }}>
            {time.toLocaleTimeString("bn-BD", { hour:"2-digit", minute:"2-digit", second:"2-digit" })}
          </div>

          <div style={{ display:"flex" }}>
            {EMPLOYEES.filter(e=>e.status==="present").slice(0,4).map((e,i) => (
              <div key={e.id} style={{ marginLeft:i>0?-8:0 }}><Avatar code={e.avatar} size={28} ring pulse={i===0}/></div>
            ))}
          </div>
          <Badge color="#22c55e">{presentCount}/{EMPLOYEES.length} Present</Badge>

          <div onClick={()=>setTab("automation")} title="Automation Hub খুলুন" style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:6, background: autoPilot?"rgba(52,211,153,.1)":"rgba(255,255,255,.04)", border:`1px solid ${autoPilot?"rgba(52,211,153,.3)":"rgba(255,255,255,.1)"}`, borderRadius:20, padding:"5px 11px", transition:"all .2s" }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:autoPilot?"#34d399":"#475569", boxShadow:autoPilot?"0 0 8px #34d399":"none", animation:autoPilot?"pulse 2s ease infinite":"none" }}/>
            <span style={{ fontSize:10, fontWeight:700, color:autoPilot?"#34d399":"#64748b", whiteSpace:"nowrap" }}>Auto-Pilot {autoPilot?"ON":"OFF"}</span>
          </div>

          <div style={{ position:"relative" }}>
            <button onClick={()=>setNotifOpen(o=>!o)} style={{ background:"rgba(255,255,255,.06)", border:"1px solid rgba(255,255,255,.1)", borderRadius:10, color:"#94a3b8", cursor:"pointer", padding:"7px 10px", display:"flex", alignItems:"center", gap:5, fontFamily:"inherit" }}>
              {I.bell("#f59e0b")}
              {unreadNotif>0 && <span style={{ background:"#ef4444", color:"#fff", borderRadius:"50%", width:16, height:16, fontSize:9, fontWeight:900, display:"flex", alignItems:"center", justifyContent:"center", position:"absolute", top:-4, right:-4, animation:"pulse 2s ease infinite" }}>{unreadNotif}</span>}
            </button>
            {notifOpen && (
              <div style={{ position:"absolute", top:"calc(100% + 8px)", right:0, width:300, background:"rgba(13,21,38,.97)", border:"1px solid rgba(255,255,255,.1)", borderRadius:14, padding:12, backdropFilter:"blur(20px)", animation:"slideDown .2s ease", zIndex:200, boxShadow:"0 20px 60px rgba(0,0,0,.7)" }}>
                <div style={{ fontSize:12, fontWeight:700, color:"#818cf8", marginBottom:10 }}>🔔 Notifications</div>
                {NOTIFICATIONS.map(n=>(
                  <div key={n.id} style={{ display:"flex", gap:9, padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,.04)" }}>
                    <div style={{ width:7, height:7, borderRadius:"50%", background: n.urgent?"#f87171":n.read?"#2d3748":"#818cf8", flexShrink:0, marginTop:4, boxShadow:`0 0 6px ${n.urgent?"#f87171":n.read?"#2d3748":"#818cf8"}` }}/>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:11, color: n.read?"#64748b":"#e2e8f0" }}>{n.text}</div>
                      <div style={{ fontSize:9, color:"#475569", marginTop:2 }}>{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ position:"relative", zIndex:10, display:"flex", background:"rgba(11,17,32,.95)", borderBottom:"1px solid rgba(255,255,255,.05)", backdropFilter:"blur(8px)", overflowX:"auto" }}>
        {TABS.map(t=>(
          <button key={t.k} onClick={()=>{ setTab(t.k); setNotifOpen(false); }} style={{ flexShrink:0, padding:"11px 13px", fontSize:11, fontWeight:700, cursor:"pointer", border:"none", background:"none", color:tab===t.k?"#818cf8":"#475569", borderBottom:tab===t.k?"2px solid #818cf8":"2px solid transparent", display:"flex", alignItems:"center", gap:5, transition:"color .2s", whiteSpace:"nowrap", fontFamily:"inherit" }}>
            {t.ico(tab===t.k)} {t.l}
            {t.k==="ai" && <span style={{ background:"linear-gradient(135deg,#7c3aed,#c084fc)", color:"#fff", borderRadius:20, padding:"1px 6px", fontSize:8, fontWeight:800 }}>AI</span>}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex:1, padding:"15px 15px 40px", overflowY:"auto", position:"relative", zIndex:10, maxWidth:920, margin:"0 auto", width:"100%" }}>

        {/* ══ OVERVIEW ══ */}
        {tab==="overview" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:12 }}>
              <StatCard label="Team Members"  val={EMPLOYEES.length}                  sub={`${presentCount} উপস্থিত আজ`}     color="#818cf8" icon="👥" delta={8}  delay={0}   />
              <StatCard label="Active Tasks"  val={activeTasks}                       sub={`${doneTasks} সম্পন্ন`}            color="#22c55e" icon="✅" delta={-3} delay={.06} />
              <StatCard label="Projects"      val={PROJECTS.length}                   sub="2 active · 1 review"               color="#c084fc" icon="📁" delta={25} delay={.12} />
              <StatCard label="Monthly Spend" val={`৳${(totalExp/1000).toFixed(1)}K`} sub="June 2026"                        color="#f59e0b" icon="💰" delta={12} delay={.18} />
            </div>

            <div style={{ ...S.card, marginBottom:12, background:"linear-gradient(135deg,rgba(192,132,252,.1),rgba(124,58,237,.05))", border:"1px solid rgba(192,132,252,.2)", animation:"stepIn .4s ease .22s both" }}>
              <div style={{ display:"flex", gap:10, alignItems:"flex-start" }}>
                <div style={{ width:36, height:36, borderRadius:11, background:"linear-gradient(135deg,#7c3aed,#c084fc)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>🤖</div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:"#c084fc", marginBottom:5 }}>⚡ AI Today's Brief</div>
                  <div style={{ fontSize:12, color:"#94a3b8", lineHeight:1.7 }}>
                    আজ <strong style={{color:"#f1f5f9"}}>{presentCount}জন উপস্থিত</strong>। <strong style={{color:"#f1f5f9"}}>{activeTasks}টি task</strong> চলছে।{" "}
                    Website project <strong style={{color:"#818cf8"}}>68% সম্পন্ন</strong> — deadline ১৪ দিন বাকি। Marketing budget প্রায় শেষ — সতর্ক থাকুন।
                  </div>
                </div>
              </div>
            </div>

            <div style={{ ...S.card, marginBottom:12, animation:"stepIn .4s ease .26s both" }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#c084fc", marginBottom:12, display:"flex", alignItems:"center", gap:7 }}>{I.project("#c084fc")} Projects Overview</div>
              {PROJECTS.map((p,i) => (
                <div key={i} style={{ marginBottom:i<PROJECTS.length-1?13:0, paddingBottom:i<PROJECTS.length-1?13:0, borderBottom:i<PROJECTS.length-1?"1px solid rgba(255,255,255,.04)":"none" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:7 }}>
                    <div>
                      <span style={{ fontWeight:600, fontSize:12, color:"#f1f5f9" }}>{p.name}</span>
                      <span style={{ fontSize:10, color:"#475569", marginLeft:8 }}>Due {p.due}</span>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                      <Badge color={p.color}>{p.status}</Badge>
                      <span style={{ fontSize:13, fontWeight:800, color:p.color }}>{p.progress}%</span>
                    </div>
                  </div>
                  <ProgressBar value={p.progress} color={p.color} height={5}/>
                  <div style={{ display:"flex", justifyContent:"space-between", marginTop:6, fontSize:10, color:"#475569" }}>
                    <div style={{ display:"flex" }}>{p.team.map((a,j)=><div key={a} style={{marginLeft:j>0?-4:0}}><Avatar code={a} size={18}/></div>)}</div>
                    <span>৳{(p.spent/1000).toFixed(0)}K / ৳{(p.budget/1000).toFixed(0)}K</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ ...S.card, animation:"stepIn .4s ease .3s both" }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#38bdf8", marginBottom:12 }}>⚡ Live Activity Feed</div>
              {[
                { text:"Sara Begum design file আপলোড করেছে",       time:"11:15 AM", color:"#e1306c" },
                { text:"Karim Mia API staging-এ push করেছে",        time:"10:45 AM", color:"#22c55e" },
                { text:"Rafiq Ahmed 3PM meeting schedule করেছে",    time:"10:30 AM", color:"#7c3aed" },
                { text:"Rahim Hossain Q2 audit শুরু করেছে",         time:"9:30 AM",  color:"#38bdf8" },
                { text:"Nadia Khatun HR form deadline মনে করিয়েছে", time:"9:05 AM",  color:"#f472b6" },
              ].map((a,i) => (
                <div key={i} style={{ display:"flex", gap:10, padding:"7px 0", borderBottom:i<4?"1px solid rgba(255,255,255,.03)":"none", animation:`stepIn .3s ease ${i*.05}s both` }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:a.color, flexShrink:0, marginTop:4, boxShadow:`0 0 8px ${a.color}` }}/>
                  <div style={{ flex:1, fontSize:11, color:"#94a3b8" }}>{a.text}</div>
                  <div style={{ fontSize:9, color:"#475569", flexShrink:0 }}>{a.time}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ AI CENTER ══ */}
        {tab==="ai" && <AICenter employees={EMPLOYEES} tasks={tasks} projects={PROJECTS} expenses={expenses}/>}

        {/* ══ AUTOMATION HUB ══ */}
        {tab==="automation" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ ...S.card, marginBottom:12, background:"linear-gradient(135deg,rgba(52,211,153,.1),rgba(56,189,248,.05))", border:"1px solid rgba(52,211,153,.25)", display:"flex", gap:16, alignItems:"center", flexWrap:"wrap" }}>
              <AutomationCore active={autoPilot}/>
              <div style={{ flex:1, minWidth:170 }}>
                <div style={{ fontWeight:800, fontSize:14, color:"#34d399" }}>Automation Engine</div>
                <div style={{ fontSize:11, color:"#64748b", marginTop:2 }}>
                  {autoPilot ? "চালু আছে — অফিসের কাজ এখন নিজে থেকে চলছে" : "বন্ধ আছে — সব কাজ এখন manual করতে হবে"}
                </div>
                <div style={{ display:"flex", gap:16, marginTop:9, flexWrap:"wrap" }}>
                  <div><span style={{ fontSize:17, fontWeight:900, color:"#34d399" }}>{automations.filter(a=>a.enabled).length}</span><span style={{ fontSize:9, color:"#475569", marginLeft:4 }}>active rules</span></div>
                  <div><span style={{ fontSize:17, fontWeight:900, color:"#38bdf8" }}>{autoStats.runsToday}</span><span style={{ fontSize:9, color:"#475569", marginLeft:4 }}>runs today</span></div>
                  <div><span style={{ fontSize:17, fontWeight:900, color:"#f59e0b" }}>{autoStats.timeSaved}m</span><span style={{ fontSize:9, color:"#475569", marginLeft:4 }}>সময় বাঁচলো</span></div>
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:10 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:10, color:autoPilot?"#34d399":"#64748b", fontWeight:700 }}>{autoPilot?"ON":"OFF"}</span>
                  <Toggle checked={autoPilot} onChange={()=>setAutoPilot(p=>!p)} color="#34d399"/>
                </div>
                <button style={S.btn("linear-gradient(135deg,#34d399,#059669)")} onClick={()=>runAutomationCycle(true)}>{I.bolt("#fff")} Run Now</button>
              </div>
            </div>

            <div style={{ ...S.card, marginBottom:12 }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#94a3b8", marginBottom:4, display:"flex", alignItems:"center", gap:7 }}>🔗 Live Workflow — সবকিছু একসাথে কাজ করছে</div>
              <FlowPipeline/>
            </div>

            <div style={{ fontSize:11, fontWeight:800, color:"#475569", textTransform:"uppercase", letterSpacing:".07em", marginBottom:10 }}>Automation Rules — {automations.filter(a=>a.enabled).length}/{automations.length} সক্রিয়</div>
            {automations.map((a,i) => (
              <div key={a.id} style={{ ...S.card, marginBottom:9, display:"flex", alignItems:"center", gap:12, animation:`stepIn .3s ease ${i*.05}s both`, border:`1px solid ${a.enabled?a.color+"25":"rgba(255,255,255,.06)"}`, opacity:a.enabled?1:.55, transition:"opacity .25s,border-color .25s" }}>
                <div style={{ width:40, height:40, borderRadius:12, background:a.color+"15", border:`1px solid ${a.color}30`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{a.icon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:700, fontSize:12, color:"#f1f5f9" }}>{a.name}</div>
                  <div style={{ fontSize:10, color:"#64748b", marginTop:2, lineHeight:1.5 }}>{a.desc}</div>
                  <div style={{ fontSize:9, color:"#475569", marginTop:4 }}>🕓 {a.freq}</div>
                </div>
                <Toggle checked={a.enabled} onChange={()=>toggleAutomation(a.id)} color={a.color}/>
              </div>
            ))}

            <div style={{ ...S.card, marginTop:4 }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#94a3b8", marginBottom:12 }}>📜 Live Activity Log</div>
              {autoLog.length===0 && <div style={{ fontSize:11, color:"#475569" }}>এখনো কোনো automation চলেনি...</div>}
              <div style={{ maxHeight:280, overflowY:"auto", paddingRight:4 }}>
                {autoLog.map((l,i) => (
                  <div key={l.id} style={{ display:"flex", gap:10, padding:"7px 0", borderBottom:i<autoLog.length-1?"1px solid rgba(255,255,255,.03)":"none", animation: i===0 ? "stepIn .3s ease both" : "none" }}>
                    <div style={{ width:7, height:7, borderRadius:"50%", background:l.color, flexShrink:0, marginTop:4, boxShadow:`0 0 8px ${l.color}` }}/>
                    <div style={{ flex:1, fontSize:11, color:"#94a3b8" }}>{l.text}</div>
                    <div style={{ fontSize:9, color:"#475569", flexShrink:0 }}>{l.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ TEAM ══ */}
        {tab==="team" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, flexWrap:"wrap", gap:8 }}>
              <div style={{ fontSize:11, fontWeight:800, color:"#475569", textTransform:"uppercase", letterSpacing:".08em" }}>Team — {EMPLOYEES.length} members</div>
              <button style={S.btn()} onClick={()=>T("Add member form — আসছে!")}>{I.add()} Add Member</button>
            </div>
            {EMPLOYEES.map((e,i) => (
              <div key={i} style={{ ...S.card, marginBottom:10, animation:`stepIn .35s ease ${i*.06}s both`, transition:"all .2s", cursor:"pointer" }}
                onMouseEnter={ev=>{(ev.currentTarget as HTMLElement).style.borderColor="rgba(129,140,248,.25)";(ev.currentTarget as HTMLElement).style.transform="translateX(4px)"}}
                onMouseLeave={ev=>{(ev.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,.06)";(ev.currentTarget as HTMLElement).style.transform="translateX(0)"}}>
                <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                  <div style={{ position:"relative" }}>
                    <Avatar code={e.avatar} size={46} ring/>
                    <div style={{ position:"absolute", bottom:1, right:1, width:11, height:11, borderRadius:"50%", background:statusMeta[e.status].c, border:"2px solid #05080f", boxShadow:`0 0 6px ${statusMeta[e.status].c}` }}/>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:700, fontSize:13, color:"#f1f5f9" }}>{e.name}</div>
                    <div style={{ fontSize:11, color:"#64748b", marginTop:2 }}>{e.role} · {e.department}</div>
                    <div style={{ fontSize:10, color:"#334155", marginTop:1 }}>{e.phone}</div>
                    <div style={{ display:"flex", gap:6, marginTop:6, flexWrap:"wrap" }}>
                      <Badge color="#818cf8">{e.tasks} tasks</Badge>
                      <Badge color={e.perf>=90?"#22c55e":e.perf>=80?"#f59e0b":"#f87171"}>{e.perf}% performance</Badge>
                    </div>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <Badge color={statusMeta[e.status].c}>{statusMeta[e.status].l}</Badge>
                    <div style={{ fontSize:10, color:"#475569", marginTop:6 }}>In: {e.checkin}</div>
                    <div style={{ fontSize:11, fontWeight:700, color:"#64748b", marginTop:3 }}>৳{(e.salary/1000).toFixed(0)}K/mo</div>
                    <ProgressBar value={e.perf} color={e.perf>=90?"#22c55e":e.perf>=80?"#f59e0b":"#f87171"} height={4} glow={false}/>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══ TASKS (Kanban) ══ */}
        {tab==="tasks" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ ...S.card, marginBottom:12 }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#22c55e", marginBottom:10, display:"flex", alignItems:"center", gap:7 }}>{I.task("#22c55e")} নতুন Task যোগ করুন</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                <input style={{ ...S.inp, flex:"2 1 150px" }} placeholder="Task title..." value={newTask.title} onChange={e=>setNewTask(p=>({...p,title:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&addTask()}/>
                <select style={{ ...S.sel, flex:"1 1 110px" }} value={newTask.assignee} onChange={e=>setNewTask(p=>({...p,assignee:e.target.value}))}>
                  <option value="">Assignee</option>
                  {EMPLOYEES.map(e=><option key={e.id} value={e.name}>{e.name}</option>)}
                </select>
                <select style={{ ...S.sel, flex:"1 1 90px" }} value={newTask.priority} onChange={e=>setNewTask(p=>({...p,priority:e.target.value}))}>
                  <option value="high">🔴 High</option>
                  <option value="medium">🟡 Medium</option>
                  <option value="low">🟢 Low</option>
                </select>
                <input style={{ ...S.inp, flex:"1 1 90px" }} placeholder="Project" value={newTask.project} onChange={e=>setNewTask(p=>({...p,project:e.target.value}))}/>
                <button style={S.btn("linear-gradient(135deg,#22c55e,#16a34a)")} onClick={addTask}>{I.add()} Add</button>
              </div>
            </div>

            <div style={{ position:"relative", marginBottom:12 }}>
              <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }}>{I.search()}</span>
              <input style={{ ...S.inp, paddingLeft:36 }} placeholder="Task বা assignee খুঁজুন..." value={searchQ} onChange={e=>setSearchQ(e.target.value)}/>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
              {taskCols.map(col => (
                <div key={col.key}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10, padding:"8px 11px", background:"rgba(255,255,255,.03)", borderRadius:10, border:"1px solid rgba(255,255,255,.05)" }}>
                    <div style={{ width:7, height:7, borderRadius:"50%", background:col.color, boxShadow:`0 0 8px ${col.color}` }}/>
                    <span style={{ fontWeight:700, fontSize:11, color:col.color }}>{col.emoji} {col.label}</span>
                    <span style={{ marginLeft:"auto", background:"rgba(255,255,255,.06)", color:"#94a3b8", borderRadius:20, width:18, height:18, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700 }}>
                      {filteredTasks.filter(t=>t.status===col.key).length}
                    </span>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:8, minHeight:60 }}>
                    {filteredTasks.filter(t=>t.status===col.key).map((t,i) => (
                      <div key={String(t.id)} style={{ background:"rgba(13,21,38,.9)", border:`1px solid ${priorityMeta[t.priority].c}18`, borderRadius:12, padding:"11px 12px", animation:`stepIn .3s ease ${i*.05}s both`, transition:"all .15s" }}
                        onMouseEnter={ev=>{const el=ev.currentTarget as HTMLElement;el.style.borderColor=priorityMeta[t.priority].c+"50";el.style.transform="translateY(-2px)";el.style.boxShadow=`0 4px 20px ${priorityMeta[t.priority].c}20`}}
                        onMouseLeave={ev=>{const el=ev.currentTarget as HTMLElement;el.style.borderColor=priorityMeta[t.priority].c+"18";el.style.transform="translateY(0)";el.style.boxShadow="none"}}>
                        <div style={{ fontSize:12, fontWeight:600, color:"#f1f5f9", marginBottom:7, lineHeight:1.4 }}>{t.title}</div>
                        <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:7 }}>
                          <Avatar code={EMPLOYEES.find(e=>e.name===t.assignee)?.avatar||"RA"} size={18}/>
                          <span style={{ fontSize:10, color:"#64748b", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{t.assignee||"Unassigned"}</span>
                          <Badge color={priorityMeta[t.priority].c} size="sm">{t.priority}</Badge>
                        </div>
                        {t.tags?.length>0 && (
                          <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:7 }}>
                            {t.tags.map((tag,ti) => <span key={ti} style={{ background:"rgba(129,140,248,.1)", color:"#818cf8", borderRadius:4, padding:"1px 6px", fontSize:9, fontWeight:700 }}>#{tag}</span>)}
                          </div>
                        )}
                        {t.due && <div style={{ fontSize:9, color:"#475569", marginBottom:8 }}>📅 {t.due}</div>}
                        <div style={{ display:"flex", gap:4 }}>
                          {taskCols.filter(c=>c.key!==t.status).map(c=>(
                            <button key={c.key} onClick={()=>moveTask(t.id,c.key)} style={{ flex:1, background:"rgba(255,255,255,.04)", color:c.color, border:`1px solid ${c.color}25`, borderRadius:6, padding:"4px 2px", fontSize:9, cursor:"pointer", fontWeight:600, fontFamily:"inherit", transition:"background .15s" }}
                              onMouseEnter={ev=>(ev.currentTarget as HTMLElement).style.background=c.color+"20"}
                              onMouseLeave={ev=>(ev.currentTarget as HTMLElement).style.background="rgba(255,255,255,.04)"}>
                              → {c.emoji}
                            </button>
                          ))}
                          <button onClick={()=>deleteTask(t.id)} style={{ background:"rgba(248,113,113,.06)", border:"1px solid rgba(248,113,113,.2)", borderRadius:6, padding:"4px 7px", cursor:"pointer", transition:"background .15s" }}
                            onMouseEnter={ev=>(ev.currentTarget as HTMLElement).style.background="rgba(248,113,113,.2)"}
                            onMouseLeave={ev=>(ev.currentTarget as HTMLElement).style.background="rgba(248,113,113,.06)"}>
                            {I.trash()}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ PROJECTS ══ */}
        {tab==="projects" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
              <div style={{ fontSize:11, fontWeight:800, color:"#475569", textTransform:"uppercase" }}>All Projects — {PROJECTS.length}</div>
              <button style={S.btn("linear-gradient(135deg,#c084fc,#7c3aed)")} onClick={()=>T("New project — আসছে!")}>{I.add()} New Project</button>
            </div>
            {PROJECTS.map((p,i) => (
              <div key={i} style={{ ...S.card, marginBottom:12, border:`1px solid ${p.color}20`, animation:`stepIn .35s ease ${i*.07}s both`, transition:"all .2s" }}
                onMouseEnter={ev=>{const el=ev.currentTarget as HTMLElement;el.style.transform="translateY(-3px)";el.style.borderColor=p.color+"45";el.style.boxShadow=`0 8px 32px ${p.color}18`}}
                onMouseLeave={ev=>{const el=ev.currentTarget as HTMLElement;el.style.transform="translateY(0)";el.style.borderColor=p.color+"20";el.style.boxShadow="none"}}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:14, color:"#f1f5f9" }}>{p.name}</div>
                    <div style={{ fontSize:11, color:"#64748b", marginTop:2 }}>Due: {p.due}</div>
                  </div>
                  <Badge color={p.color}>{p.status}</Badge>
                </div>
                <div style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontSize:11, color:"#64748b" }}>Progress</span>
                    <span style={{ fontSize:13, fontWeight:800, color:p.color }}>{p.progress}%</span>
                  </div>
                  <ProgressBar value={p.progress} color={p.color} height={7}/>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, padding:"10px 0", borderTop:"1px solid rgba(255,255,255,.04)" }}>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:13, fontWeight:800, color:"#f1f5f9" }}>৳{(p.spent/1000).toFixed(0)}K</div>
                    <div style={{ fontSize:9, color:"#475569" }}>Spent</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:13, fontWeight:800, color:p.color }}>৳{(p.budget/1000).toFixed(0)}K</div>
                    <div style={{ fontSize:9, color:"#475569" }}>Budget</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:13, fontWeight:800, color:"#94a3b8" }}>{tasks.filter(t=>t.project===p.name&&t.status!=="done").length}</div>
                    <div style={{ fontSize:9, color:"#475569" }}>Open tasks</div>
                  </div>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:8 }}>
                  <div style={{ display:"flex" }}>
                    {p.team.map((a,j)=><div key={a} style={{marginLeft:j>0?-6:0}}><Avatar code={a} size={24} ring/></div>)}
                  </div>
                  <ProgressBar value={(p.spent/p.budget)*100} color={p.spent/p.budget>.85?"#f87171":"#22c55e"} height={4} glow={false}/>
                  <span style={{ fontSize:9, color:"#475569" }}>{Math.round(p.spent/p.budget*100)}% budget</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══ CHAT ══ */}
        {tab==="chat" && (
          <div style={{ animation:"fadeSlide .35s ease", maxWidth:600 }}>
            <div style={{ ...S.card, marginBottom:10, background:"linear-gradient(135deg,rgba(56,189,248,.08),rgba(13,21,38,.8))", border:"1px solid rgba(56,189,248,.18)", display:"flex", gap:10, alignItems:"center" }}>
              {I.chat("#38bdf8")}
              <div>
                <div style={{ fontWeight:700, fontSize:13, color:"#38bdf8" }}>Team Chat — General</div>
                <div style={{ fontSize:10, color:"#64748b" }}>{presentCount} online · {EMPLOYEES.length} total</div>
              </div>
              <div style={{ marginLeft:"auto", display:"flex" }}>
                {EMPLOYEES.slice(0,4).map((e,i)=><div key={e.id} style={{marginLeft:i>0?-5:0}}><Avatar code={e.avatar} size={22}/></div>)}
              </div>
            </div>

            {msgs.filter(m=>m.pinned).map(m=>(
              <div key={m.id} style={{ ...S.card, marginBottom:9, background:"rgba(124,58,237,.08)", border:"1px solid rgba(124,58,237,.25)", display:"flex", gap:8, alignItems:"center" }}>
                {I.pin("#a78bfa")}<span style={{ fontSize:11, color:"#c4b5fd", fontWeight:600 }}>📌 {m.text}</span>
              </div>
            ))}

            <div ref={chatRef} style={{ ...S.card, height:360, overflowY:"auto", display:"flex", flexDirection:"column", gap:11, marginBottom:10 }}>
              {msgs.map((m,i) => (
                <div key={m.id} style={{ display:"flex", gap:8, flexDirection:m.isMe?"row-reverse":"row", animation:`stepIn .25s ease ${i*.04}s both` }}>
                  <Avatar code={m.avatar} size={30}/>
                  <div style={{ maxWidth:"78%" }}>
                    {!m.isMe && <div style={{ fontSize:9, color:avatarColors[m.avatar]||"#818cf8", marginBottom:3, fontWeight:700 }}>{m.sender}</div>}
                    <div style={{ background:m.isMe?"linear-gradient(135deg,#7c3aed,#4f46e5)":"rgba(26,37,64,.85)", padding:"10px 13px", borderRadius:m.isMe?"14px 14px 4px 14px":"14px 14px 14px 4px", fontSize:12, lineHeight:1.55, border:"1px solid rgba(255,255,255,.06)" }}>
                      {m.text}
                    </div>
                    {m.reactions?.length>0 && (
                      <div style={{ display:"flex", gap:3, marginTop:4, flexDirection:m.isMe?"row-reverse":"row" }}>
                        {[...new Set(m.reactions)].map((r,ri) => (
                          <span key={ri} style={{ background:"rgba(255,255,255,.07)", borderRadius:20, padding:"2px 7px", fontSize:11, border:"1px solid rgba(255,255,255,.08)" }}>
                            {r} <span style={{ fontSize:9, color:"#64748b" }}>{m.reactions.filter(x=>x===r).length}</span>
                          </span>
                        ))}
                      </div>
                    )}
                    <div style={{ fontSize:9, color:"#475569", marginTop:3, textAlign:m.isMe?"right":"left" }}>{m.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <input style={{ ...S.inp, flex:1 }} value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendChat()} placeholder="Message লিখুন... (Enter)"/>
              <button style={S.btn()} onClick={sendChat}>{I.send()} Send</button>
            </div>
          </div>
        )}

        {/* ══ HR ══ */}
        {tab==="hr" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ ...S.card, marginBottom:12, background:"linear-gradient(135deg,rgba(244,114,182,.08),rgba(13,21,38,.8))", border:"1px solid rgba(244,114,182,.2)" }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#f472b6", marginBottom:12, display:"flex", alignItems:"center", gap:7 }}>{I.hr("#f472b6")} HR Management</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
                {[
                  { label:"Total Employees", val:EMPLOYEES.length, color:"#818cf8" },
                  { label:"Leave Requests", val:leaveReqs.filter(r=>r.status==="pending").length, color:"#f59e0b" },
                  { label:"Avg Performance", val:`${Math.round(EMPLOYEES.reduce((s,e)=>s+e.perf,0)/EMPLOYEES.length)}%`, color:"#22c55e" },
                ].map((s,i) => (
                  <div key={i} style={{ background:"rgba(255,255,255,.04)", border:`1px solid ${s.color}20`, borderRadius:12, padding:"12px", textAlign:"center" }}>
                    <div style={{ fontSize:20, fontWeight:900, color:s.color }}>{s.val}</div>
                    <div style={{ fontSize:10, color:"#64748b", marginTop:2 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ ...S.card, marginBottom:12 }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#f59e0b", marginBottom:12, display:"flex", alignItems:"center", gap:7 }}>{I.leave()} Leave Requests</div>
              {leaveReqs.map((r,i) => (
                <div key={r.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 0", borderBottom:i<leaveReqs.length-1?"1px solid rgba(255,255,255,.04)":"none", animation:`stepIn .3s ease ${i*.07}s both` }}>
                  <Avatar code={EMPLOYEES.find(e=>e.name===r.name)?.avatar||"RA"} size={38}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:12, color:"#f1f5f9" }}>{r.name}</div>
                    <div style={{ fontSize:10, color:"#64748b", marginTop:2 }}>{r.type} · {r.from} → {r.to} ({r.days} days)</div>
                  </div>
                  {r.status==="pending" ? (
                    <div style={{ display:"flex", gap:6 }}>
                      <button onClick={()=>handleLeave(r.id,"approved")} style={{ background:"rgba(34,197,94,.12)", border:"1px solid rgba(34,197,94,.3)", color:"#22c55e", borderRadius:8, padding:"6px 12px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>✓ অনুমোদন</button>
                      <button onClick={()=>handleLeave(r.id,"rejected")} style={{ background:"rgba(248,113,113,.08)", border:"1px solid rgba(248,113,113,.25)", color:"#f87171", borderRadius:8, padding:"6px 12px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>✗ বাতিল</button>
                    </div>
                  ) : (
                    <Badge color={r.status==="approved"?"#22c55e":"#f87171"}>{r.status==="approved"?"✓ অনুমোদিত":"✗ বাতিল"}</Badge>
                  )}
                </div>
              ))}
            </div>

            <div style={{ ...S.card }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#818cf8", marginBottom:12 }}>📊 Performance Overview</div>
              {EMPLOYEES.map((e,i) => (
                <div key={i} style={{ display:"flex", gap:10, alignItems:"center", padding:"9px 0", borderBottom:i<EMPLOYEES.length-1?"1px solid rgba(255,255,255,.04)":"none" }}>
                  <Avatar code={e.avatar} size={30}/>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:12, fontWeight:600, color:"#f1f5f9", marginBottom:4 }}>{e.name}</div>
                    <ProgressBar value={e.perf} color={e.perf>=90?"#22c55e":e.perf>=80?"#f59e0b":"#f87171"} height={5}/>
                  </div>
                  <div style={{ fontSize:13, fontWeight:800, color:e.perf>=90?"#22c55e":e.perf>=80?"#f59e0b":"#f87171", flexShrink:0, minWidth:38, textAlign:"right" }}>{e.perf}%</div>
                  {e.perf>=90 && <span style={{ fontSize:14 }}>⭐</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ ATTENDANCE ══ */}
        {tab==="attendance" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:12 }}>
              {[
                { label:"Present",  val:EMPLOYEES.filter(e=>e.status==="present").length, color:"#22c55e", icon:"✅" },
                { label:"Absent",   val:EMPLOYEES.filter(e=>e.status==="absent").length,  color:"#f87171", icon:"❌" },
                { label:"On Leave", val:EMPLOYEES.filter(e=>e.status==="leave").length,   color:"#f59e0b", icon:"🌴" },
              ].map((s,i) => (
                <div key={i} style={{ ...S.card, textAlign:"center", animation:`stepIn .3s ease ${i*.07}s both`, border:`1px solid ${s.color}20` }}>
                  <div style={{ fontSize:24 }}>{s.icon}</div>
                  <div style={{ fontSize:26, fontWeight:900, color:s.color, lineHeight:1, marginTop:4 }}>{s.val}</div>
                  <div style={{ fontSize:10, color:"#64748b", marginTop:3 }}>{s.label}</div>
                </div>
              ))}
            </div>
            {EMPLOYEES.map((e,i) => (
              <div key={i} style={{ ...S.card, marginBottom:9, display:"flex", gap:12, alignItems:"center", animation:`stepIn .35s ease ${i*.06}s both`, transition:"border-color .2s" }}
                onMouseEnter={ev=>(ev.currentTarget as HTMLElement).style.borderColor=statusMeta[e.status].c+"30"}
                onMouseLeave={ev=>(ev.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,.06)"}>
                <div style={{ position:"relative" }}>
                  <Avatar code={e.avatar} size={40} ring/>
                  <div style={{ position:"absolute", bottom:0, right:0, width:11, height:11, borderRadius:"50%", background:statusMeta[e.status].c, border:"2px solid #05080f" }}/>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:13, color:"#f1f5f9" }}>{e.name}</div>
                  <div style={{ fontSize:10, color:"#64748b" }}>{e.role} · {e.department}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <Badge color={statusMeta[e.status].c}>{statusMeta[e.status].l}</Badge>
                  <div style={{ fontSize:9, color:"#475569", marginTop:5 }}>Check-in: {e.checkin}</div>
                </div>
              </div>
            ))}
            <div style={{ ...S.card, marginTop:4 }}>
              <div style={{ fontSize:12, fontWeight:700, color:"#94a3b8", marginBottom:12 }}>📊 Weekly Attendance</div>
              <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:70 }}>
                {[["রবি",75],["সোম",100],["মঙ্গল",60],["বুধ",100],["বৃহ",83],["শুক্র",40]].map(([d,v],i) => (
                  <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                    <div style={{ fontSize:9, color:v===100?"#22c55e":"#475569", fontWeight:700 }}>{v}%</div>
                    <div style={{ width:"100%", height:`${Number(v)*.6}px`, background:`linear-gradient(180deg,${v===100?"#22c55e":Number(v)>=80?"#818cf8":"#f59e0b"},${v===100?"#16a34a":Number(v)>=80?"#4f46e5":"#d97706"})`, borderRadius:"4px 4px 0 0", transition:"height .8s ease" }}/>
                    <div style={{ fontSize:9, color:"#475569" }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ EXPENSES ══ */}
        {tab==="expenses" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ ...S.card, marginBottom:12, background:"linear-gradient(135deg,rgba(13,21,38,.85),rgba(120,53,15,.25))", border:"1px solid rgba(245,158,11,.2)", animation:"stepIn .3s ease both" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontSize:10, color:"#f59e0b", fontWeight:700, letterSpacing:".08em" }}>JUNE 2026 TOTAL</div>
                  <div style={{ fontSize:30, fontWeight:900, color:"#f59e0b", marginTop:4, fontVariantNumeric:"tabular-nums" }}>৳{totalExp.toLocaleString()}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:10, color:"#64748b" }}>Budget: ৳25,000</div>
                  <div style={{ fontSize:11, color:totalExp>25000?"#f87171":"#22c55e", fontWeight:700, marginTop:2 }}>
                    {totalExp>25000 ? "⚠ Over budget" : `৳${(25000-totalExp).toLocaleString()} বাকি`}
                  </div>
                  <div style={{ fontSize:10, color:"#475569", marginTop:2 }}>Pending: {expenses.filter(e=>!e.approved).length}</div>
                </div>
              </div>
              <div style={{ marginTop:12 }}>
                <ProgressBar value={Math.min((totalExp/25000)*100,100)} color={totalExp>25000?"#f87171":"#f59e0b"} height={8}/>
              </div>
            </div>

            <div style={{ ...S.card, marginBottom:12 }}>
              <div style={{ fontWeight:700, fontSize:12, color:"#f59e0b", marginBottom:10, display:"flex", alignItems:"center", gap:7 }}>💰 নতুন Expense</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                <input style={{ ...S.inp, flex:"2 1 140px" }} placeholder="Expense বিবরণ" value={newExp.title} onChange={e=>setNewExp(p=>({...p,title:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&addExp()}/>
                <input style={{ ...S.inp, flex:"1 1 90px" }} placeholder="৳ পরিমাণ" type="number" value={newExp.amount} onChange={e=>setNewExp(p=>({...p,amount:e.target.value}))}/>
                <select style={{ ...S.sel, flex:"1 1 90px" }} value={newExp.category} onChange={e=>setNewExp(p=>({...p,category:e.target.value}))}>
                  {["Utility","Marketing","Tech","HR","Misc"].map(c=><option key={c}>{c}</option>)}
                </select>
                <button style={S.btn("linear-gradient(135deg,#f59e0b,#d97706)")} onClick={addExp}>{I.add()} Add</button>
              </div>
            </div>

            {expenses.map((e,i) => (
              <div key={e.id} style={{ ...S.card, marginBottom:9, display:"flex", alignItems:"center", gap:12, animation:`stepIn .35s ease ${i*.05}s both`, border:e.approved?"1px solid rgba(34,197,94,.12)":"1px solid rgba(245,158,11,.12)" }}>
                <div style={{ width:40, height:40, borderRadius:12, background:"rgba(245,158,11,.1)", border:"1px solid rgba(245,158,11,.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, fontSize:18 }}>💰</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:13, color:"#f1f5f9" }}>{e.title}</div>
                  <div style={{ fontSize:10, color:"#64748b", marginTop:2 }}>{e.category} · {e.date}</div>
                </div>
                <div style={{ fontWeight:800, color:"#f59e0b", fontSize:15, flexShrink:0 }}>৳{e.amount.toLocaleString()}</div>
                {e.approved ? (
                  <Badge color="#22c55e">✓ Approved</Badge>
                ) : (
                  <button onClick={()=>approveExp(e.id)} style={{ background:"rgba(34,197,94,.1)", border:"1px solid rgba(34,197,94,.3)", color:"#22c55e", borderRadius:8, padding:"5px 11px", fontSize:10, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap", fontFamily:"inherit" }}>✓ Approve</button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ══ DOCS ══ */}
        {tab==="docs" && (
          <div style={{ animation:"fadeSlide .35s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, flexWrap:"wrap", gap:8 }}>
              <div style={{ fontSize:11, fontWeight:800, color:"#475569", textTransform:"uppercase" }}>Documents — {docs.length}</div>
              <button style={S.btn("linear-gradient(135deg,#60a5fa,#3b82f6)")} onClick={()=>T("Upload — আসছে!")}>{I.add()} Upload</button>
            </div>
            <div style={{ position:"relative", marginBottom:12 }}>
              <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }}>{I.search()}</span>
              <input style={{ ...S.inp, paddingLeft:36 }} placeholder="Document খুঁজুন..." value={searchQ} onChange={e=>setSearchQ(e.target.value)}/>
            </div>
            {docs.filter(d=>!searchQ||d.title.toLowerCase().includes(searchQ.toLowerCase())).map((d,i) => (
              <div key={d.id} style={{ ...S.card, marginBottom:9, display:"flex", gap:12, alignItems:"center", animation:`stepIn .3s ease ${i*.06}s both`, transition:"all .2s", cursor:"pointer" }}
                onMouseEnter={ev=>{const el=ev.currentTarget as HTMLElement;el.style.borderColor="rgba(96,165,250,.25)";el.style.transform="translateX(4px)"}}
                onMouseLeave={ev=>{const el=ev.currentTarget as HTMLElement;el.style.borderColor="rgba(255,255,255,.06)";el.style.transform="translateX(0)"}}>
                <div style={{ width:42, height:42, borderRadius:12, background:(docTypeColor[d.type]||"#818cf8")+"18", border:`1px solid ${(docTypeColor[d.type]||"#818cf8")}30`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <span style={{ fontSize:11, fontWeight:800, color:docTypeColor[d.type]||"#818cf8" }}>{d.type}</span>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:13, color:"#f1f5f9", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{d.title}</div>
                  <div style={{ fontSize:10, color:"#64748b", marginTop:2 }}>{d.owner} · {d.modified} · {d.size}</div>
                </div>
                <div style={{ display:"flex", gap:6 }}>
                  <button onClick={()=>T(`${d.title} খোলা হচ্ছে...`)} style={{ background:"rgba(96,165,250,.1)", border:"1px solid rgba(96,165,250,.2)", color:"#60a5fa", borderRadius:8, padding:"5px 10px", fontSize:10, cursor:"pointer", fontFamily:"inherit" }}>👁 Open</button>
                  <button onClick={()=>T(`${d.title} ডাউনলোড হচ্ছে...`)} style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", color:"#94a3b8", borderRadius:8, padding:"5px 10px", fontSize:10, cursor:"pointer", fontFamily:"inherit" }}>↓</button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

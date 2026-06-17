import { useState, useRef, useCallback } from "react";
import DashboardLayout from "../components/DashboardLayout";

// ── Types ──────────────────────────────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  nameBn: string;
  price: number;
  colors: string[];
  sizes: string[];
  stock: number;
  category: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
}

interface AiOrder {
  id: number;
  platform: "whatsapp" | "facebook" | "instagram";
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "shipped";
  createdAt: string;
}

// ── Mock Data ──────────────────────────────────────────────────────────────────
const INIT_PRODUCTS: Product[] = [
  { id:1, name:"Cotton Shirt",    nameBn:"কটন শার্ট",      price:450,  colors:["লাল","নীল","সাদা"],    sizes:["S","M","L","XL"],      stock:23, category:"শার্ট",   description:"প্রিমিয়াম কটন শার্ট", imageUrl:"https://cdn-icons-png.flaticon.com/512/2406/2406517.png", isActive:true  },
  { id:2, name:"Denim Pant",      nameBn:"ডেনিম প্যান্ট",  price:850,  colors:["নীল","কালো","ধূসর"],   sizes:["30","32","34","36"],    stock:14, category:"প্যান্ট", description:"স্লিম ফিট ডেনিম",      imageUrl:"https://cdn-icons-png.flaticon.com/512/2406/2406521.png", isActive:true  },
  { id:3, name:"Kamiz Set",       nameBn:"কামিজ সেট",      price:1200, colors:["গোলাপী","সবুজ","হলুদ"], sizes:["S","M","L","XL","XXL"], stock:4,  category:"কামিজ",  description:"থ্রি-পিস কামিজ সেট",   imageUrl:"https://cdn-icons-png.flaticon.com/512/2406/2406503.png", isActive:true  },
  { id:4, name:"Kids T-Shirt",    nameBn:"কিডস টি-শার্ট",  price:220,  colors:["লাল","হলুদ","সবুজ"],   sizes:["2Y","4Y","6Y","8Y"],   stock:0,  category:"শিশু",   description:"নরম কটন শিশু টি-শার্ট", imageUrl:"https://cdn-icons-png.flaticon.com/512/2406/2406512.png", isActive:true  },
  { id:5, name:"Saree",           nameBn:"শাড়ি",           price:1850, colors:["লাল","সোনালী","বেগুনি"],sizes:["Free"],                stock:8,  category:"শাড়ি",  description:"সিল্ক শাড়ি",            imageUrl:"https://cdn-icons-png.flaticon.com/512/2406/2406516.png", isActive:true  },
  { id:6, name:"Polo Shirt",      nameBn:"পোলো শার্ট",     price:550,  colors:["সাদা","নীল","কালো"],   sizes:["S","M","L","XL"],      stock:3,  category:"শার্ট",  description:"প্রিমিয়াম পোলো",        imageUrl:"https://cdn-icons-png.flaticon.com/512/2406/2406517.png", isActive:true  },
];

const INIT_ORDERS: AiOrder[] = [
  { id:1, platform:"whatsapp",  customerName:"Rahim Uddin",    customerPhone:"01711-234567", customerAddress:"ঢাকা, মিরপুর-১০",  productName:"কটন শার্ট (লাল, L)",   quantity:2, totalPrice:900,  status:"pending",   createdAt:"আজ, ১০:৩০" },
  { id:2, platform:"facebook",  customerName:"Fatema Begum",   customerPhone:"01812-345678", customerAddress:"চট্টগ্রাম, আগ্রাবাদ",productName:"কামিজ সেট (গোলাপী, M)",quantity:1, totalPrice:1200, status:"confirmed", createdAt:"আজ, ৯:১৫"  },
  { id:3, platform:"instagram", customerName:"Karim Ahmed",    customerPhone:"01911-456789", customerAddress:"সিলেট, জিন্দাবাজার", productName:"ডেনিম প্যান্ট (৩২)",    quantity:1, totalPrice:850,  status:"shipped",   createdAt:"গতকাল"       },
  { id:4, platform:"whatsapp",  customerName:"Nusrat Jahan",   customerPhone:"01612-567890", customerAddress:"ঢাকা, ধানমন্ডি",    productName:"শাড়ি (লাল)",           quantity:1, totalPrice:1850, status:"pending",   createdAt:"আজ, ৮:০০"  },
  { id:5, platform:"facebook",  customerName:"Sabbir Hossain", customerPhone:"01753-678901", customerAddress:"রাজশাহী, বোয়ালিয়া",productName:"পোলো শার্ট (সাদা, XL)", quantity:3, totalPrice:1650, status:"pending",   createdAt:"আজ, ৭:৪৫"  },
];

const CATEGORIES = ["শার্ট","প্যান্ট","কামিজ","শাড়ি","শিশু","পোশাক","অন্যান্য"];
const ALL_COLORS  = ["লাল","নীল","সাদা","কালো","সবুজ","হলুদ","গোলাপী","ধূসর","বেগুনি","সোনালী","বাদামী","কমলা"];
const ALL_SIZES   = ["S","M","L","XL","XXL","2Y","4Y","6Y","8Y","Free","28","30","32","34","36","38"];

// ── Helpers ────────────────────────────────────────────────────────────────────
const platformMeta = {
  whatsapp:  { label:"WhatsApp",  color:"#25D366", bg:"rgba(37,211,102,.12)",  icon:"https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" },
  facebook:  { label:"Facebook",  color:"#1877F2", bg:"rgba(24,119,242,.12)",  icon:"https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" },
  instagram: { label:"Instagram", color:"#E1306C", bg:"rgba(225,48,108,.12)",  icon:"https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" },
};

const statusMeta: Record<string,{color:string;label:string}> = {
  pending:   { color:"#f59e0b", label:"অপেক্ষমান" },
  confirmed: { color:"#22c55e", label:"নিশ্চিত"   },
  cancelled: { color:"#f87171", label:"বাতিল"      },
  shipped:   { color:"#38bdf8", label:"পাঠানো হয়েছে"},
};

function stockBadge(stock: number) {
  if (stock === 0) return { label:"শেষ",    bg:"rgba(248,113,113,.18)", color:"#f87171" };
  if (stock < 5)   return { label:`${stock} — কম`, bg:"rgba(245,158,11,.15)", color:"#f59e0b" };
  return               { label:`${stock}টি`, bg:"rgba(34,197,94,.12)", color:"#22c55e" };
}

// ── Sub-components ─────────────────────────────────────────────────────────────
function PlatformPill({ platform }: { platform: "whatsapp"|"facebook"|"instagram" }) {
  const m = platformMeta[platform];
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:5, background:m.bg, border:`1px solid ${m.color}30`, borderRadius:20, padding:"3px 9px", fontSize:10, fontWeight:700, color:m.color, whiteSpace:"nowrap" }}>
      <img src={m.icon} alt={m.label} width={12} height={12} style={{ objectFit:"contain", borderRadius:2 }}/>
      {m.label}
    </span>
  );
}

function StockBadge({ stock }: { stock: number }) {
  const b = stockBadge(stock);
  return <span style={{ background:b.bg, color:b.color, border:`1px solid ${b.color}30`, borderRadius:20, padding:"2px 9px", fontSize:10, fontWeight:800 }}>{b.label}</span>;
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function ProductInventoryDashboard() {
  const [tab, setTab]         = useState<"products"|"stock"|"ai"|"orders">("products");
  const [products, setProducts] = useState<Product[]>(INIT_PRODUCTS);
  const [orders, setOrders]   = useState<AiOrder[]>(INIT_ORDERS);
  const [searchQ, setSearchQ] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast]     = useState("");
  const [aiToggles, setAiToggles] = useState({ whatsapp:true, facebook:true, instagram:false });
  const [stockEdit, setStockEdit] = useState<Record<number,string>>({});
  const fileRef = useRef<HTMLInputElement>(null);
  const imgUploadRef = useRef<HTMLInputElement>(null);
  const [imgUploading, setImgUploading] = useState(false);

  const [form, setForm] = useState({
    name:"", nameBn:"", price:"", colors:[] as string[], sizes:[] as string[],
    stock:"", category:"শার্ট", description:"", imageUrl:"",
  });

  const showT = useCallback((m: string) => { setToast(m); setTimeout(()=>setToast(""),2600); }, []);

  const handleImageUpload = async (file: File) => {
    setImgUploading(true);
    try {
      const fd = new FormData();
      fd.append("image", file);
      const res = await fetch("/api/products/upload", { method:"POST", body:fd });
      if (res.ok) {
        const { imageUrl } = await res.json();
        setForm(f => ({ ...f, imageUrl }));
        showT("✅ ছবি upload হয়েছে!");
      } else {
        const preview = URL.createObjectURL(file);
        setForm(f => ({ ...f, imageUrl: preview }));
        showT("ছবি locally দেখা যাচ্ছে (server offline)");
      }
    } catch {
      const preview = URL.createObjectURL(file);
      setForm(f => ({ ...f, imageUrl: preview }));
      showT("ছবি locally দেখা যাচ্ছে");
    } finally {
      setImgUploading(false);
    }
  };

  const addProduct = () => {
    if (!form.name || !form.price) { showT("⚠️ নাম ও দাম আবশ্যক"); return; }
    const np: Product = {
      id: Date.now(), name:form.name, nameBn:form.nameBn, price:Number(form.price),
      colors:form.colors, sizes:form.sizes, stock:Number(form.stock)||0,
      category:form.category, description:form.description,
      imageUrl:form.imageUrl || "https://cdn-icons-png.flaticon.com/512/2406/2406517.png", isActive:true,
    };
    setProducts(p=>[np,...p]);
    setForm({ name:"", nameBn:"", price:"", colors:[], sizes:[], stock:"", category:"শার্ট", description:"", imageUrl:"" });
    setShowAdd(false);
    showT("✅ Product যোগ হয়েছে!");
  };

  const deleteProduct = (id: number) => {
    setProducts(p=>p.filter(x=>x.id!==id));
    showT("🗑️ Product মুছে গেছে");
  };

  const toggleColor = (c: string) => setForm(f=>({ ...f, colors:f.colors.includes(c)?f.colors.filter(x=>x!==c):[...f.colors,c] }));
  const toggleSize  = (s: string) => setForm(f=>({ ...f, sizes: f.sizes.includes(s)?f.sizes.filter(x=>x!==s):[...f.sizes,s] }));

  const applyStockEdit = (id: number) => {
    const val = Number(stockEdit[id]);
    if (isNaN(val)) return;
    setProducts(p=>p.map(x=>x.id===id?{...x,stock:val}:x));
    setStockEdit(e=>{ const n={...e}; delete n[id]; return n; });
    showT("✅ Stock আপডেট হয়েছে");
  };

  const confirmOrder = (id: number) => { setOrders(o=>o.map(x=>x.id===id?{...x,status:"confirmed" as const}:x)); showT("✅ Order নিশ্চিত হয়েছে"); };
  const cancelOrder  = (id: number) => { setOrders(o=>o.map(x=>x.id===id?{...x,status:"cancelled" as const}:x)); showT("❌ Order বাতিল হয়েছে"); };
  const bookCourier  = (id: number) => { setOrders(o=>o.map(x=>x.id===id?{...x,status:"shipped" as const}:x));   showT("🚚 Courier booking হয়েছে!"); };

  const filteredProducts = products.filter(p => {
    const q = searchQ.toLowerCase();
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.nameBn.includes(q) || p.category.includes(q);
    const matchC = catFilter==="all" || p.category===catFilter;
    return matchQ && matchC;
  });

  const lowStock  = products.filter(p=>p.stock>0 && p.stock<5).length;
  const outStock  = products.filter(p=>p.stock===0).length;
  const pendingOr = orders.filter(o=>o.status==="pending").length;

  // ── Styles ───────────────────────────────────────────────────────────────────
  const S = {
    card: { background:"rgba(15,20,34,.88)", border:"1px solid rgba(255,255,255,.07)", borderRadius:14, padding:"16px", boxShadow:"0 2px 0 rgba(255,255,255,.04) inset, 0 12px 32px -8px rgba(0,0,0,.55)" } as React.CSSProperties,
    inp:  { background:"rgba(7,11,21,.9)", border:"1px solid rgba(255,255,255,.09)", borderRadius:9, color:"#e2e8f0", padding:"10px 13px", fontSize:13, outline:"none", width:"100%", boxSizing:"border-box" as const, fontFamily:"inherit", transition:"border-color .2s" } as React.CSSProperties,
    sel:  { background:"rgba(7,11,21,.9)", border:"1px solid rgba(255,255,255,.09)", borderRadius:9, color:"#e2e8f0", padding:"10px 13px", fontSize:13, outline:"none", fontFamily:"inherit" } as React.CSSProperties,
    btn:  (bg="linear-gradient(135deg,#8b5cf6,#6d28d9)") => ({ background:bg, color:"#fff", border:"none", borderRadius:9, padding:"10px 16px", fontSize:13, fontWeight:700, cursor:"pointer", display:"inline-flex", alignItems:"center", gap:6, fontFamily:"inherit", transition:"transform .15s,box-shadow .15s", boxShadow:"0 4px 14px -4px rgba(0,0,0,.5)" }) as React.CSSProperties,
    label: { fontSize:11, fontWeight:700, color:"#6060a0", marginBottom:5, display:"block", textTransform:"uppercase" as const, letterSpacing:".06em" } as React.CSSProperties,
  };

  const TABS = [
    { k:"products", l:"📦 Products",          badge: products.length      },
    { k:"stock",    l:"📊 Stock Management",   badge: lowStock+outStock>0?lowStock+outStock:undefined },
    { k:"ai",       l:"🤖 AI Connect",         badge: undefined },
    { k:"orders",   l:"🛒 Order Inbox",        badge: pendingOr>0?pendingOr:undefined },
  ] as const;

  return (
    <DashboardLayout title="Products & Inventory">
      <style>{`
        @keyframes fadeSlide{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes stepIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
        .pi-btn:hover{transform:translateY(-1px) !important;box-shadow:0 8px 24px rgba(139,92,246,.4) !important}
        .pi-row:hover{background:rgba(139,92,246,.06) !important;border-color:rgba(139,92,246,.18) !important}
        input:focus,select:focus{border-color:rgba(139,92,246,.6) !important;box-shadow:0 0 0 3px rgba(139,92,246,.1) !important}
        .toggle-pill{position:relative;width:42px;height:23px;border-radius:20px;cursor:pointer;transition:all .25s;flex-shrink:0}
        .toggle-pill-dot{position:absolute;top:3px;width:17px;height:17px;border-radius:50%;transition:all .25s}
      `}</style>

      {/* Toast */}
      {toast && <div style={{ position:"fixed", top:20, left:"50%", transform:"translateX(-50%)", background:"linear-gradient(135deg,#1e3a2f,#14532d)", color:"#bbf7d0", border:"1px solid #16a34a", borderRadius:12, padding:"10px 20px", fontSize:13, fontWeight:700, zIndex:9999, animation:"toastIn .3s ease", boxShadow:"0 8px 32px rgba(0,0,0,.7)", whiteSpace:"nowrap" }}>{toast}</div>}

      <div style={{ padding:"20px 20px 48px", maxWidth:960, margin:"0 auto" }}>

        {/* Page Header */}
        <div style={{ marginBottom:20, display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
          <div>
            <h1 style={{ fontSize:22, fontWeight:900, color:"#f1f5f9", margin:0, display:"flex", alignItems:"center", gap:10 }}>
              <span style={{ fontSize:26 }}>📦</span>
              Products & Inventory
              <span style={{ fontSize:10, fontWeight:800, background:"linear-gradient(135deg,#8b5cf6,#06b6d4)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", border:"1px solid rgba(139,92,246,.3)", borderRadius:6, padding:"2px 7px" }}>AI-Powered</span>
            </h1>
            <p style={{ margin:"5px 0 0", fontSize:13, color:"#6060a0" }}>WhatsApp, Facebook ও Instagram-এ AI দিয়ে product বিক্রি করুন — সম্পূর্ণ স্বয়ংক্রিয়</p>
          </div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            <div style={{ ...S.card, padding:"10px 14px", display:"flex", alignItems:"center", gap:8, border:"1px solid rgba(245,158,11,.2)" }}>
              <span style={{ fontSize:16 }}>⚠️</span>
              <div><div style={{ fontSize:18, fontWeight:900, color:"#f59e0b" }}>{lowStock}</div><div style={{ fontSize:9, color:"#64748b" }}>Low Stock</div></div>
            </div>
            <div style={{ ...S.card, padding:"10px 14px", display:"flex", alignItems:"center", gap:8, border:"1px solid rgba(248,113,113,.2)" }}>
              <span style={{ fontSize:16 }}>🚫</span>
              <div><div style={{ fontSize:18, fontWeight:900, color:"#f87171" }}>{outStock}</div><div style={{ fontSize:9, color:"#64748b" }}>Out of Stock</div></div>
            </div>
            <div style={{ ...S.card, padding:"10px 14px", display:"flex", alignItems:"center", gap:8, border:"1px solid rgba(34,197,94,.2)" }}>
              <span style={{ fontSize:16 }}>🛒</span>
              <div><div style={{ fontSize:18, fontWeight:900, color:"#22c55e" }}>{pendingOr}</div><div style={{ fontSize:9, color:"#64748b" }}>New Orders</div></div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:3, marginBottom:18, background:"rgba(11,17,32,.8)", borderRadius:12, padding:4, border:"1px solid rgba(255,255,255,.06)", overflowX:"auto" }}>
          {TABS.map(t => (
            <button key={t.k} onClick={()=>setTab(t.k)}
              style={{ flex:1, minWidth:120, padding:"9px 14px", borderRadius:9, fontSize:12, fontWeight:700, cursor:"pointer", border:"none", background:tab===t.k?"linear-gradient(135deg,rgba(139,92,246,.3),rgba(109,40,217,.2))":"transparent", color:tab===t.k?"#c4b5fd":"#6060a0", transition:"all .2s", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:6, position:"relative", boxShadow:tab===t.k?"0 0 0 1px rgba(139,92,246,.4) inset":"none", whiteSpace:"nowrap" }}>
              {t.l}
              {t.badge !== undefined && <span style={{ background:"#f87171", color:"#fff", borderRadius:"50%", minWidth:17, height:17, fontSize:9, fontWeight:900, display:"inline-flex", alignItems:"center", justifyContent:"center", padding:"0 4px" }}>{t.badge}</span>}
            </button>
          ))}
        </div>

        {/* ═══ TAB 1: PRODUCTS ═══ */}
        {tab==="products" && (
          <div style={{ animation:"fadeSlide .3s ease" }}>
            {/* Controls */}
            <div style={{ display:"flex", gap:8, marginBottom:14, flexWrap:"wrap" }}>
              <div style={{ position:"relative", flex:"2 1 200px" }}>
                <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:14, pointerEvents:"none" }}>🔍</span>
                <input style={{ ...S.inp, paddingLeft:36 }} placeholder="Product খুঁজুন..." value={searchQ} onChange={e=>setSearchQ(e.target.value)}/>
              </div>
              <select style={{ ...S.sel, flex:"1 1 120px" }} value={catFilter} onChange={e=>setCatFilter(e.target.value)}>
                <option value="all">সব Category</option>
                {CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
              </select>
              <button className="pi-btn" onClick={()=>fileRef.current?.click()} style={S.btn("linear-gradient(135deg,#0f766e,#0d9488)")}>
                <span>📥</span> CSV Import
              </button>
              <input ref={fileRef} type="file" accept=".csv" style={{ display:"none" }} onChange={()=>showT("CSV import — শীঘ্রই আসছে!")}/>
              <button className="pi-btn" onClick={()=>setShowAdd(s=>!s)} style={S.btn()}>
                <span>{showAdd?"✕":"+"}</span> {showAdd?"বন্ধ করুন":"Product যোগ করুন"}
              </button>
            </div>

            {/* Add Product Form */}
            {showAdd && (
              <div style={{ ...S.card, marginBottom:16, border:"1px solid rgba(139,92,246,.25)", background:"linear-gradient(135deg,rgba(139,92,246,.08),rgba(15,20,34,.9))", animation:"stepIn .3s ease" }}>
                <div style={{ fontWeight:800, fontSize:14, color:"#c4b5fd", marginBottom:14, display:"flex", alignItems:"center", gap:8 }}>
                  ➕ নতুন Product যোগ করুন
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                  <div>
                    <label style={S.label}>Product নাম (English)</label>
                    <input style={S.inp} placeholder="Cotton Shirt" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/>
                  </div>
                  <div>
                    <label style={S.label}>Product নাম (বাংলা)</label>
                    <input style={S.inp} placeholder="কটন শার্ট" value={form.nameBn} onChange={e=>setForm(f=>({...f,nameBn:e.target.value}))}/>
                  </div>
                  <div>
                    <label style={S.label}>দাম (৳)</label>
                    <input style={S.inp} type="number" placeholder="450" value={form.price} onChange={e=>setForm(f=>({...f,price:e.target.value}))}/>
                  </div>
                  <div>
                    <label style={S.label}>Stock পরিমাণ</label>
                    <input style={S.inp} type="number" placeholder="10" value={form.stock} onChange={e=>setForm(f=>({...f,stock:e.target.value}))}/>
                  </div>
                  <div>
                    <label style={S.label}>Category</label>
                    <select style={S.sel} value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
                      {CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={S.label}>Product ছবি</label>
                    <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                      {form.imageUrl && (
                        <div style={{ width:46, height:46, borderRadius:10, background:"rgba(139,92,246,.12)", border:"1px solid rgba(139,92,246,.25)", overflow:"hidden", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                          <img src={form.imageUrl} alt="preview" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                        </div>
                      )}
                      <div style={{ flex:1, display:"flex", gap:6 }}>
                        <button
                          type="button"
                          onClick={()=>imgUploadRef.current?.click()}
                          disabled={imgUploading}
                          style={{ ...S.btn("linear-gradient(135deg,#0f766e,#0d9488)"), flex:1, fontSize:12, opacity: imgUploading ? 0.6 : 1 }}
                        >
                          {imgUploading ? "⏳ uploading..." : "📷 ছবি upload করুন"}
                        </button>
                        <input
                          ref={imgUploadRef}
                          type="file"
                          accept="image/*"
                          style={{ display:"none" }}
                          onChange={e=>{ const f=e.target.files?.[0]; if(f) handleImageUpload(f); }}
                        />
                      </div>
                    </div>
                    <input
                      style={{ ...S.inp, marginTop:6, fontSize:11 }}
                      placeholder="অথবা ছবির URL দিন: https://..."
                      value={form.imageUrl}
                      onChange={e=>setForm(f=>({...f,imageUrl:e.target.value}))}
                    />
                  </div>
                </div>

                <div style={{ marginTop:12 }}>
                  <label style={S.label}>রং নির্বাচন করুন</label>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {ALL_COLORS.map(c=>(
                      <button key={c} onClick={()=>toggleColor(c)} style={{ padding:"5px 12px", borderRadius:20, fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit", border:"1px solid", transition:"all .15s", background:form.colors.includes(c)?"rgba(139,92,246,.3)":"rgba(255,255,255,.04)", borderColor:form.colors.includes(c)?"#8b5cf6":"rgba(255,255,255,.1)", color:form.colors.includes(c)?"#c4b5fd":"#6060a0" }}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop:12 }}>
                  <label style={S.label}>সাইজ নির্বাচন করুন</label>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {ALL_SIZES.map(s=>(
                      <button key={s} onClick={()=>toggleSize(s)} style={{ padding:"5px 12px", borderRadius:20, fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit", border:"1px solid", transition:"all .15s", background:form.sizes.includes(s)?"rgba(6,182,212,.2)":"rgba(255,255,255,.04)", borderColor:form.sizes.includes(s)?"#06b6d4":"rgba(255,255,255,.1)", color:form.sizes.includes(s)?"#67e8f9":"#6060a0" }}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop:12 }}>
                  <label style={S.label}>বিবরণ</label>
                  <input style={S.inp} placeholder="Product সম্পর্কে সংক্ষিপ্ত বিবরণ..." value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/>
                </div>

                <div style={{ marginTop:14, display:"flex", gap:8 }}>
                  <button className="pi-btn" onClick={addProduct} style={S.btn()}>✅ Product সংরক্ষণ করুন</button>
                  <button onClick={()=>setShowAdd(false)} style={{ ...S.btn("rgba(255,255,255,.06)"), color:"#94a3b8", border:"1px solid rgba(255,255,255,.1)" }}>বাতিল</button>
                </div>
              </div>
            )}

            {/* Product Grid */}
            {filteredProducts.length===0 && (
              <div style={{ ...S.card, textAlign:"center", padding:"40px 20px", color:"#475569" }}>
                <div style={{ fontSize:36, marginBottom:10 }}>📦</div>
                <div style={{ fontWeight:700 }}>কোনো product পাওয়া যায়নি</div>
                <div style={{ fontSize:12, marginTop:4 }}>নতুন product যোগ করুন বা filter পরিবর্তন করুন</div>
              </div>
            )}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:12 }}>
              {filteredProducts.map((p,i)=>(
                <div key={p.id} className="pi-row" style={{ ...S.card, animation:`stepIn .3s ease ${i*.04}s both`, transition:"all .2s", border:`1px solid ${p.stock===0?"rgba(248,113,113,.18)":p.stock<5?"rgba(245,158,11,.18)":"rgba(255,255,255,.07)"}` }}>
                  <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                    <div style={{ width:52, height:52, borderRadius:12, background:"rgba(139,92,246,.1)", border:"1px solid rgba(139,92,246,.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, overflow:"hidden" }}>
                      <img src={p.imageUrl} alt={p.name} width={36} height={36} style={{ objectFit:"contain", filter:"drop-shadow(0 2px 6px rgba(139,92,246,.4))" }}/>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontWeight:700, fontSize:13, color:"#f1f5f9", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.nameBn || p.name}</div>
                      <div style={{ fontSize:11, color:"#64748b", marginTop:1 }}>{p.name} · {p.category}</div>
                      <div style={{ fontSize:16, fontWeight:900, color:"#8b5cf6", marginTop:4 }}>৳{p.price.toLocaleString()}</div>
                    </div>
                    <StockBadge stock={p.stock}/>
                  </div>

                  <div style={{ marginTop:10, display:"flex", gap:5, flexWrap:"wrap" }}>
                    {p.colors.map(c=>(
                      <span key={c} style={{ background:"rgba(139,92,246,.1)", color:"#a78bfa", border:"1px solid rgba(139,92,246,.2)", borderRadius:20, padding:"1px 7px", fontSize:9, fontWeight:700 }}>{c}</span>
                    ))}
                  </div>
                  <div style={{ marginTop:5, display:"flex", gap:5, flexWrap:"wrap" }}>
                    {p.sizes.map(s=>(
                      <span key={s} style={{ background:"rgba(6,182,212,.08)", color:"#67e8f9", border:"1px solid rgba(6,182,212,.2)", borderRadius:20, padding:"1px 7px", fontSize:9, fontWeight:700 }}>{s}</span>
                    ))}
                  </div>

                  <div style={{ marginTop:12, display:"flex", gap:6, paddingTop:10, borderTop:"1px solid rgba(255,255,255,.05)" }}>
                    <button onClick={()=>showT("Edit — শীঘ্রই আসছে!")} style={{ flex:1, background:"rgba(139,92,246,.1)", border:"1px solid rgba(139,92,246,.2)", color:"#a78bfa", borderRadius:8, padding:"6px", fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>✏️ Edit</button>
                    <button onClick={()=>deleteProduct(p.id)} style={{ background:"rgba(248,113,113,.08)", border:"1px solid rgba(248,113,113,.2)", color:"#f87171", borderRadius:8, padding:"6px 10px", fontSize:11, cursor:"pointer", fontFamily:"inherit" }}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ TAB 2: STOCK MANAGEMENT ═══ */}
        {tab==="stock" && (
          <div style={{ animation:"fadeSlide .3s ease" }}>
            {/* Alerts row */}
            {(lowStock>0 || outStock>0) && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                {outStock>0 && (
                  <div style={{ ...S.card, border:"1px solid rgba(248,113,113,.3)", background:"rgba(248,113,113,.06)", display:"flex", gap:10, alignItems:"center" }}>
                    <div style={{ fontSize:24 }}>🚫</div>
                    <div><div style={{ fontSize:18, fontWeight:900, color:"#f87171" }}>{outStock}টি product শেষ</div><div style={{ fontSize:11, color:"#64748b", marginTop:2 }}>এখনই stock দিন নাহলে sale মিস হবে</div></div>
                  </div>
                )}
                {lowStock>0 && (
                  <div style={{ ...S.card, border:"1px solid rgba(245,158,11,.3)", background:"rgba(245,158,11,.06)", display:"flex", gap:10, alignItems:"center" }}>
                    <div style={{ fontSize:24 }}>⚠️</div>
                    <div><div style={{ fontSize:18, fontWeight:900, color:"#f59e0b" }}>{lowStock}টি product কম</div><div style={{ fontSize:11, color:"#64748b", marginTop:2 }}>৫-এর কম stock আছে — দ্রুত restock করুন</div></div>
                  </div>
                )}
              </div>
            )}

            <div style={S.card}>
              <div style={{ fontWeight:700, fontSize:13, color:"#94a3b8", marginBottom:14 }}>📊 সব Product এর Stock</div>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                  <thead>
                    <tr style={{ borderBottom:"1px solid rgba(255,255,255,.06)" }}>
                      {["Product","Category","দাম","Stock","Status","আপডেট"].map(h=>(
                        <th key={h} style={{ textAlign:"left", padding:"8px 10px", fontSize:10, fontWeight:800, color:"#475569", textTransform:"uppercase", letterSpacing:".07em", whiteSpace:"nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p,i)=>(
                      <tr key={p.id} className="pi-row" style={{ borderBottom:"1px solid rgba(255,255,255,.04)", transition:"background .15s", animation:`stepIn .3s ease ${i*.04}s both` }}>
                        <td style={{ padding:"10px 10px" }}>
                          <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                            <img src={p.imageUrl} alt={p.name} width={28} height={28} style={{ objectFit:"contain", borderRadius:6, background:"rgba(139,92,246,.1)", padding:2 }}/>
                            <div>
                              <div style={{ fontWeight:600, color:"#f1f5f9" }}>{p.nameBn||p.name}</div>
                              <div style={{ fontSize:10, color:"#64748b" }}>{p.name}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding:"10px 10px" }}><span style={{ background:"rgba(139,92,246,.1)", color:"#a78bfa", borderRadius:20, padding:"2px 9px", fontSize:10, fontWeight:700 }}>{p.category}</span></td>
                        <td style={{ padding:"10px 10px", fontWeight:700, color:"#8b5cf6" }}>৳{p.price.toLocaleString()}</td>
                        <td style={{ padding:"10px 10px" }}>
                          <span style={{ fontWeight:800, color:p.stock===0?"#f87171":p.stock<5?"#f59e0b":"#22c55e", fontSize:15 }}>{p.stock}</span>
                          <span style={{ fontSize:10, color:"#475569", marginLeft:3 }}>টি</span>
                        </td>
                        <td style={{ padding:"10px 10px" }}><StockBadge stock={p.stock}/></td>
                        <td style={{ padding:"10px 10px" }}>
                          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                            <input
                              type="number" min="0"
                              placeholder={String(p.stock)}
                              value={stockEdit[p.id]??""} 
                              onChange={e=>setStockEdit(s=>({...s,[p.id]:e.target.value}))}
                              style={{ ...S.inp, width:70, padding:"6px 9px", fontSize:12 }}
                            />
                            {stockEdit[p.id]!==undefined && (
                              <button onClick={()=>applyStockEdit(p.id)} style={{ background:"rgba(34,197,94,.12)", border:"1px solid rgba(34,197,94,.3)", color:"#22c55e", borderRadius:7, padding:"6px 10px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>✓</button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Stock distribution chart */}
            <div style={{ ...S.card, marginTop:14 }}>
              <div style={{ fontWeight:700, fontSize:13, color:"#94a3b8", marginBottom:12 }}>📈 Stock Distribution</div>
              <div style={{ display:"flex", gap:8, alignItems:"flex-end", height:80 }}>
                {products.map((p,i) => {
                  const maxStock = Math.max(...products.map(x=>x.stock), 1);
                  const h = Math.max((p.stock/maxStock)*72, 4);
                  const c = p.stock===0?"#f87171":p.stock<5?"#f59e0b":"#8b5cf6";
                  return (
                    <div key={p.id} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, animation:`stepIn .4s ease ${i*.06}s both` }}>
                      <div style={{ fontSize:9, color:c, fontWeight:700 }}>{p.stock}</div>
                      <div style={{ width:"100%", height:h, background:`linear-gradient(180deg,${c},${c}99)`, borderRadius:"3px 3px 0 0", transition:"height .8s ease", boxShadow:`0 0 10px ${c}40` }}/>
                      <div style={{ fontSize:8, color:"#475569", textAlign:"center", maxWidth:40, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.nameBn||p.name}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ═══ TAB 3: AI CONNECT ═══ */}
        {tab==="ai" && (
          <div style={{ animation:"fadeSlide .3s ease" }}>
            <div style={{ ...S.card, marginBottom:14, background:"linear-gradient(135deg,rgba(139,92,246,.1),rgba(6,182,212,.05))", border:"1px solid rgba(139,92,246,.25)" }}>
              <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                <div style={{ width:44, height:44, borderRadius:14, background:"linear-gradient(135deg,#7c3aed,#c084fc)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🤖</div>
                <div>
                  <div style={{ fontWeight:800, fontSize:15, color:"#c4b5fd" }}>AI Product Reply Engine</div>
                  <div style={{ fontSize:12, color:"#6060a0", marginTop:2 }}>Toggle চালু রাখলে customer message করলেই AI আপনার product দেখে automatically জবাব দেবে</div>
                </div>
                <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6 }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 8px #22c55e", animation:"pulse 2s ease infinite" }}/>
                  <span style={{ fontSize:10, color:"#22c55e", fontWeight:700 }}>AI Ready</span>
                </div>
              </div>
            </div>

            {/* Platform toggles */}
            {(["whatsapp","facebook","instagram"] as const).map((platform,pi) => {
              const m = platformMeta[platform];
              const on = aiToggles[platform];
              return (
                <div key={platform} style={{ ...S.card, marginBottom:12, border:`1px solid ${on?m.color+"25":"rgba(255,255,255,.07)"}`, transition:"border-color .3s", animation:`stepIn .3s ease ${pi*.08}s both` }}>
                  <div style={{ display:"flex", gap:14, alignItems:"center" }}>
                    <div style={{ width:50, height:50, borderRadius:14, background:m.bg, border:`1px solid ${m.color}30`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <img src={m.icon} alt={m.label} width={30} height={30} style={{ objectFit:"contain" }}/>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:14, color:"#f1f5f9" }}>{m.label} AI Reply</div>
                      <div style={{ fontSize:11, color:"#64748b", marginTop:3, lineHeight:1.5 }}>
                        {on
                          ? `✅ চালু আছে — ${m.label}-এ কেউ message করলে AI আপনার products দেখে বাংলায় জবাব দেবে`
                          : `❌ বন্ধ আছে — ${m.label} AI reply নিষ্ক্রিয়`}
                      </div>
                      {on && (
                        <div style={{ display:"flex", gap:8, marginTop:8, flexWrap:"wrap" }}>
                          {["product জিজ্ঞেস করলে দাম বলবে","রং ও সাইজ জানাবে","order নিতে নাম ও ঠিকানা চাইবে","stock শেষ হলে জানাবে"].map(f=>(
                            <span key={f} style={{ background:"rgba(34,197,94,.08)", color:"#4ade80", border:"1px solid rgba(34,197,94,.2)", borderRadius:20, padding:"2px 9px", fontSize:9, fontWeight:700 }}>✓ {f}</span>
                          ))}
                          <span style={{ background:"rgba(139,92,246,.12)", color:"#c4b5fd", border:"1px solid rgba(139,92,246,.3)", borderRadius:20, padding:"2px 9px", fontSize:9, fontWeight:700 }}>📷 ছবি দেখে product চিনবে</span>
                          <span style={{ background:"rgba(56,189,248,.1)", color:"#38bdf8", border:"1px solid rgba(56,189,248,.25)", borderRadius:20, padding:"2px 9px", fontSize:9, fontWeight:700 }}>🖼️ product ছবি WhatsApp এ পাঠাবে</span>
                        </div>
                      )}
                    </div>
                    {/* Toggle */}
                    <div
                      className="toggle-pill"
                      style={{ background:on?m.color+"30":"rgba(255,255,255,.08)", border:`1px solid ${on?m.color:"rgba(255,255,255,.15)"}` }}
                      onClick={()=>{ setAiToggles(t=>({...t,[platform]:!t[platform]})); showT(on?`${m.label} AI বন্ধ হয়েছে`:`${m.label} AI চালু হয়েছে! 🚀`); }}
                    >
                      <div className="toggle-pill-dot" style={{ background:on?m.color:"#475569", left:on?21:3, boxShadow:on?`0 0 8px ${m.color}`:"none" }}/>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* AI Preview */}
            <div style={{ ...S.card, border:"1px solid rgba(6,182,212,.2)", background:"rgba(6,182,212,.04)" }}>
              <div style={{ fontWeight:700, fontSize:13, color:"#67e8f9", marginBottom:12, display:"flex", alignItems:"center", gap:7 }}>
                💬 AI Reply Preview — এইভাবে উত্তর দেবে
              </div>
              {[
                { q:"আপনার শার্টের দাম কত?", a:`আমাদের কাছে বর্তমানে ${products.filter(p=>p.category==="শার্ট").length}টি শার্ট আছে:\n🔹 কটন শার্ট — ৳450 (লাল, নীল, সাদা | S-XL)\n🔹 পোলো শার্ট — ৳550 (সাদা, নীল, কালো | S-XL)\n\n⬆️ (product ছবি স্বয়ংক্রিয়ভাবে পাঠানো হয়)\n\nকোনটা পছন্দ হলে রং ও সাইজ জানান 😊` },
                { q:"[ছবি পাঠায়] এই জামা আছে?", a:`ছবিটা দেখলাম! এটা কটন শার্টের মতো মনে হচ্ছে 🎉\n\n⬆️ (product ছবি + দাম স্বয়ংক্রিয়ভাবে পাঠানো হয়)\n\n✅ কটন শার্ট — ৳450\nরং: লাল, নীল, সাদা\nসাইজ: S, M, L, XL\n\nঅর্ডার দিতে নাম ও ঠিকানা দিন 📍` },
      ].map((ex,i)=>(
                <div key={i} style={{ marginBottom:i===0?12:0 }}>
                  <div style={{ display:"flex", gap:8, justifyContent:"flex-end", marginBottom:6 }}>
                    <div style={{ background:"rgba(6,182,212,.15)", border:"1px solid rgba(6,182,212,.2)", borderRadius:"14px 14px 4px 14px", padding:"8px 12px", fontSize:12, color:"#e2e8f0", maxWidth:"80%" }}>{ex.q}</div>
                    <div style={{ width:26, height:26, borderRadius:"50%", background:"rgba(6,182,212,.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, flexShrink:0 }}>👤</div>
                  </div>
                  <div style={{ display:"flex", gap:8, marginBottom:i===0?8:0 }}>
                    <div style={{ width:26, height:26, borderRadius:"50%", background:"linear-gradient(135deg,#7c3aed,#c084fc)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, flexShrink:0 }}>🤖</div>
                    <div style={{ background:"rgba(26,37,64,.9)", border:"1px solid rgba(255,255,255,.06)", borderRadius:"14px 14px 14px 4px", padding:"8px 12px", fontSize:11, color:"#cbd5e1", lineHeight:1.6, whiteSpace:"pre-line", maxWidth:"85%" }}>{ex.a}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ ...S.card, marginTop:14, border:"1px solid rgba(245,158,11,.2)", background:"rgba(245,158,11,.04)" }}>
              <div style={{ fontWeight:700, fontSize:13, color:"#f59e0b", marginBottom:8 }}>🔑 API Key Setup</div>
              <div style={{ fontSize:12, color:"#64748b", lineHeight:1.6 }}>
                AI feature সম্পূর্ণ কাজ করতে Anthropic API key দরকার। Settings → API Keys থেকে যোগ করুন।
              </div>
              <button onClick={()=>showT("Settings এ যাচ্ছেন...")} style={{ ...S.btn("linear-gradient(135deg,#d97706,#b45309)"), marginTop:10, fontSize:12 }}>
                ⚙️ Settings এ যান
              </button>
            </div>
          </div>
        )}

        {/* ═══ TAB 4: ORDER INBOX ═══ */}
        {tab==="orders" && (
          <div style={{ animation:"fadeSlide .3s ease" }}>
            {/* Platform stats */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:14 }}>
              {(["whatsapp","facebook","instagram"] as const).map(platform=>{
                const m = platformMeta[platform];
                const count = orders.filter(o=>o.platform===platform).length;
                return (
                  <div key={platform} style={{ ...S.card, border:`1px solid ${m.color}20`, textAlign:"center", animation:"stepIn .3s ease both" }}>
                    <img src={m.icon} alt={m.label} width={28} height={28} style={{ objectFit:"contain", marginBottom:6 }}/>
                    <div style={{ fontSize:22, fontWeight:900, color:m.color }}>{count}</div>
                    <div style={{ fontSize:10, color:"#64748b" }}>{m.label} Orders</div>
                  </div>
                );
              })}
            </div>

            {/* Order filter */}
            <div style={{ display:"flex", gap:6, marginBottom:12, flexWrap:"wrap" }}>
              {(["all","pending","confirmed","shipped","cancelled"] as const).map(s=>(
                <button key={s} onClick={()=>setSearchQ(s==="all"?"":s)} style={{ padding:"6px 13px", borderRadius:20, fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit", border:"1px solid", transition:"all .15s", background:searchQ===(s==="all"?"":s)?"rgba(139,92,246,.2)":"rgba(255,255,255,.04)", borderColor:searchQ===(s==="all"?"":s)?"#8b5cf6":"rgba(255,255,255,.1)", color:searchQ===(s==="all"?"":s)?"#c4b5fd":"#6060a0" }}>
                  {s==="all"?"🗂️ সব":statusMeta[s]?.label||s}
                </button>
              ))}
              <div style={{ marginLeft:"auto", fontSize:12, color:"#475569", display:"flex", alignItems:"center", gap:6 }}>
                মোট আয়: <strong style={{ color:"#22c55e", fontSize:14 }}>৳{orders.filter(o=>o.status!=="cancelled").reduce((s,o)=>s+o.totalPrice,0).toLocaleString()}</strong>
              </div>
            </div>

            {/* Orders list */}
            {orders
              .filter(o=>!searchQ || o.status===searchQ)
              .map((o,i)=>{
                const m = platformMeta[o.platform];
                const sm = statusMeta[o.status];
                return (
                  <div key={o.id} style={{ ...S.card, marginBottom:10, border:`1px solid ${m.color}15`, animation:`stepIn .3s ease ${i*.05}s both`, transition:"all .2s" }}
                    onMouseEnter={ev=>(ev.currentTarget as HTMLElement).style.borderColor=m.color+"30"}
                    onMouseLeave={ev=>(ev.currentTarget as HTMLElement).style.borderColor=m.color+"15"}>
                    <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                      <div style={{ width:44, height:44, borderRadius:12, background:m.bg, border:`1px solid ${m.color}30`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        <img src={m.icon} alt={m.label} width={26} height={26} style={{ objectFit:"contain" }}/>
                      </div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                          <span style={{ fontWeight:700, fontSize:14, color:"#f1f5f9" }}>{o.customerName}</span>
                          <PlatformPill platform={o.platform}/>
                          <span style={{ fontSize:10, color:sm.color, background:sm.color+"15", border:`1px solid ${sm.color}30`, borderRadius:20, padding:"2px 8px", fontWeight:700 }}>{sm.label}</span>
                          <span style={{ fontSize:10, color:"#475569", marginLeft:"auto" }}>{o.createdAt}</span>
                        </div>
                        <div style={{ fontSize:12, color:"#94a3b8", marginTop:5, display:"grid", gridTemplateColumns:"1fr 1fr", gap:"3px 16px" }}>
                          <span>📱 {o.customerPhone}</span>
                          <span>📦 {o.productName}</span>
                          <span>📍 {o.customerAddress}</span>
                          <span>🔢 পরিমাণ: {o.quantity}টি</span>
                        </div>
                        <div style={{ marginTop:8, display:"flex", alignItems:"center", gap:10 }}>
                          <span style={{ fontSize:18, fontWeight:900, color:"#22c55e" }}>৳{o.totalPrice.toLocaleString()}</span>
                          <div style={{ display:"flex", gap:6, marginLeft:"auto" }}>
                            {o.status==="pending" && <>
                              <button onClick={()=>confirmOrder(o.id)} style={{ background:"rgba(34,197,94,.12)", border:"1px solid rgba(34,197,94,.3)", color:"#22c55e", borderRadius:8, padding:"6px 12px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>✓ নিশ্চিত করুন</button>
                              <button onClick={()=>cancelOrder(o.id)} style={{ background:"rgba(248,113,113,.08)", border:"1px solid rgba(248,113,113,.25)", color:"#f87171", borderRadius:8, padding:"6px 12px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>✗ বাতিল</button>
                            </>}
                            {o.status==="confirmed" && (
                              <button onClick={()=>bookCourier(o.id)} style={{ background:"linear-gradient(135deg,rgba(56,189,248,.2),rgba(6,182,212,.1))", border:"1px solid rgba(56,189,248,.3)", color:"#38bdf8", borderRadius:8, padding:"6px 14px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>🚚 Courier Book করুন</button>
                            )}
                            {(o.status==="shipped"||o.status==="cancelled") && (
                              <span style={{ fontSize:11, color:"#475569", fontStyle:"italic" }}>{o.status==="shipped"?"পাঠানো হয়েছে ✓":"বাতিল হয়েছে"}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

            {orders.filter(o=>!searchQ||o.status===searchQ).length===0 && (
              <div style={{ ...S.card, textAlign:"center", padding:"40px 20px", color:"#475569" }}>
                <div style={{ fontSize:36, marginBottom:10 }}>🛒</div>
                <div style={{ fontWeight:700 }}>এই status-এ কোনো order নেই</div>
              </div>
            )}
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

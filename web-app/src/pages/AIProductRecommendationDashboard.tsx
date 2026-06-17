import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const S: Record<string, React.CSSProperties> = {
  card: { background: "#0f0f1a", border: "1px solid rgba(6,182,212,0.2)", borderRadius: 16, padding: 24, marginBottom: 20 },
  label: { color: "#22d3ee", fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", display: "block", marginBottom: 6 },
  input: { width: "100%", background: "rgba(6,182,212,0.05)", border: "1px solid rgba(6,182,212,0.2)", borderRadius: 10, padding: "11px 14px", color: "#f0f0ff", fontSize: 14, boxSizing: "border-box", outline: "none" },
  btn: { background: "linear-gradient(135deg,#0891b2,#0e7490)", border: "none", borderRadius: 10, padding: "11px 22px", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" },
  badge: { display: "inline-block", padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 700 },
  tag: { display: "inline-block", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "rgba(6,182,212,0.12)", color: "#22d3ee", marginRight: 4, marginBottom: 4 },
};

const products = [
  { id: 1, name: "Premium Saree Collection", category: "Fashion", price: 3500, stock: 42, sales: 187, rating: 4.8, img: "👗" },
  { id: 2, name: "Men's Panjabi Set", category: "Fashion", price: 1800, stock: 67, sales: 142, rating: 4.6, img: "👘" },
  { id: 3, name: "Gold-Plated Necklace", category: "Jewellery", price: 2200, stock: 28, sales: 98, rating: 4.9, img: "📿" },
  { id: 4, name: "Organic Face Cream", category: "Beauty", price: 650, stock: 120, sales: 310, rating: 4.5, img: "🧴" },
  { id: 5, name: "Smart Watch BD", category: "Electronics", price: 4500, stock: 15, sales: 76, rating: 4.3, img: "⌚" },
  { id: 6, name: "Handmade Kantha Stitch Bag", category: "Accessories", price: 900, stock: 54, sales: 203, rating: 4.7, img: "👜" },
];

const bundles = [
  {
    name: "Eid Special Bundle",
    items: ["Premium Saree Collection", "Gold-Plated Necklace"],
    discount: "15%",
    uplift: "+৳2,100 avg order value",
    confidence: 91,
    tags: ["Eid", "Festive", "Fashion"],
  },
  {
    name: "Beauty Starter Pack",
    items: ["Organic Face Cream", "Handmade Kantha Stitch Bag"],
    discount: "12%",
    uplift: "+৳850 avg order value",
    confidence: 78,
    tags: ["Beauty", "Lifestyle"],
  },
  {
    name: "Tech + Style Combo",
    items: ["Smart Watch BD", "Men's Panjabi Set"],
    discount: "10%",
    uplift: "+৳1,300 avg order value",
    confidence: 65,
    tags: ["Electronics", "Fashion", "Gift"],
  },
];

const personas = [
  { icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png", name: "Festival Shopper", desc: "Buys during Eid, Puja, and holiday seasons", size: "34%", topProd: "Saree, Necklace, Panjabi" },
  { icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png", name: "Beauty Enthusiast", desc: "Frequently buys skincare and accessories", size: "28%", topProd: "Face Cream, Bag, Jewellery" },
  { icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", name: "Corporate Gifter", desc: "Bulk orders, prefers premium items", size: "18%", topProd: "Smart Watch, Panjabi, Necklace" },
  { icon: "https://cdn-icons-png.flaticon.com/512/2331/2331717.png", name: "Bargain Hunter", desc: "Responds to discounts and flash sales", size: "20%", topProd: "All categories during sales" },
];

const rules = [
  { trigger: "Cart has Saree", action: "Show matching Necklace + Bag", status: "Active", lift: "+23%" },
  { trigger: "Viewed Smart Watch 2+ times", action: "Offer 5% loyalty discount", status: "Active", lift: "+18%" },
  { trigger: "Order > ৳5,000", action: "Upsell Premium Saree", status: "Active", lift: "+31%" },
  { trigger: "Repeat customer (3rd order)", action: "Show VIP Bundle", status: "Paused", lift: "+41%" },
];

export default function AIProductRecommendationDashboard({ onBack }: { onBack?: () => void }) {
  const [tab, setTab] = useState<"overview" | "bundles" | "personas" | "rules">("overview");
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const cats = ["All", ...Array.from(new Set(products.map(p => p.category)))];
  const filtered = products.filter(p =>
    (filterCat === "All" || p.category === filterCat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => { setAnalyzing(false); setAnalyzed(true); }, 2000);
  };

  return (
    <DashboardLayout title="AI Product Recommendation">
      <div style={{ padding: "24px 28px", maxWidth: 1150, margin: "0 auto" }}>

        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
          {onBack && (
            <button onClick={onBack} style={{ background: "none", border: "none", color: "#22d3ee", fontSize: 20, cursor: "pointer" }}>←</button>
          )}
          <div>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#fff" }}>🛍️ AI Product Recommendation</h1>
            <p style={{ margin: "4px 0 0", color: "#4a4a7a", fontSize: 13 }}>Upsell, cross-sell & personalize for every buyer</p>
          </div>
          <button onClick={handleAnalyze} disabled={analyzing} style={{ ...S.btn, marginLeft: "auto", opacity: analyzing ? 0.7 : 1, minWidth: 160 }}>
            {analyzing ? "🔄 Analyzing..." : "✨ Run AI Analysis"}
          </button>
        </div>

        {analyzed && (
          <div style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.25)", borderRadius: 12, padding: "14px 18px", marginBottom: 20, display: "flex", gap: 20, alignItems: "center" }}>
            <span style={{ fontSize: 22 }}>🤖</span>
            <div>
              <div style={{ color: "#22d3ee", fontWeight: 700, fontSize: 14, marginBottom: 2 }}>AI Analysis Complete</div>
              <div style={{ color: "#8080b0", fontSize: 13 }}>Identified 3 high-converting bundles, 4 customer personas, and 4 personalization rules. Estimated revenue uplift: <span style={{ color: "#4ade80", fontWeight: 700 }}>+৳18,400/month</span>.</div>
            </div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
          {[
            { label: "Products",       value: "6",          icon: "https://cdn-icons-png.flaticon.com/512/2331/2331717.png", color: "#06b6d4" },
            { label: "Avg Rating",     value: "4.6★",       icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png",  color: "#f59e0b" },
            { label: "Top Seller",     value: "Face Cream", icon: "https://cdn-icons-png.flaticon.com/512/3652/3652191.png",  color: "#22c55e" },
            { label: "Revenue Uplift", value: "+৳4,250",    icon: "https://cdn-icons-png.flaticon.com/512/2460/2460471.png",  color: "#a855f7" },
          ].map(s => (
            <div key={s.label} style={{ ...S.card, marginBottom: 0, textAlign: "center" }}>
              <img src={s.icon} alt={s.label} style={{ width: 28, height: 28, objectFit: "contain", marginBottom: 8, filter: `drop-shadow(0 0 6px ${s.color})` }} />
              <div style={{ fontSize: analyzed && s.label === "Revenue Uplift" ? 18 : 22, fontWeight: 800, color: s.color }}>{analyzed && s.label === "Revenue Uplift" ? "+৳18,400" : s.value}</div>
              <div style={{ color: "#6060a0", fontSize: 12, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {(["overview", "bundles", "personas", "rules"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: tab === t ? "rgba(6,182,212,0.15)" : "rgba(255,255,255,0.04)",
              color: tab === t ? "#22d3ee" : "#6060a0",
              borderBottom: tab === t ? "2px solid #06b6d4" : "2px solid transparent",
            }}>
              {t === "overview" ? "📦 Products" : t === "bundles" ? "🎁 Bundles" : t === "personas" ? "👥 Personas" : "⚡ Rules"}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <>
            <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search products..." style={{ ...S.input, width: 220 }} />
              {cats.map(c => (
                <button key={c} onClick={() => setFilterCat(c)} style={{
                  padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
                  background: filterCat === c ? "rgba(6,182,212,0.2)" : "rgba(255,255,255,0.04)",
                  color: filterCat === c ? "#22d3ee" : "#6060a0",
                }}>
                  {c}
                </button>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
              {filtered.map(p => (
                <div key={p.id} style={{ ...S.card, marginBottom: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <span style={{ fontSize: 36 }}>{p.img}</span>
                    <span style={{ ...S.badge, background: "rgba(6,182,212,0.12)", color: "#22d3ee" }}>{p.category}</span>
                  </div>
                  <div style={{ color: "#f0f0ff", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ color: "#fbbf24", fontSize: 16, fontWeight: 800, marginBottom: 10 }}>৳{p.price.toLocaleString()}</div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
                    {[
                      { l: "Stock", v: p.stock },
                      { l: "Sales", v: p.sales },
                      { l: "Rating", v: p.rating + "★" },
                    ].map(m => (
                      <div key={m.l} style={{ textAlign: "center", background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "8px 4px" }}>
                        <div style={{ color: "#f0f0ff", fontWeight: 700, fontSize: 14 }}>{m.v}</div>
                        <div style={{ color: "#6060a0", fontSize: 10, marginTop: 2 }}>{m.l}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ color: "#6060a0", fontSize: 11 }}>AI Recommendation Score</span>
                      <span style={{ color: "#22d3ee", fontSize: 11, fontWeight: 700 }}>{Math.round(60 + (p.sales / 4))}%</span>
                    </div>
                    <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
                      <div style={{ height: "100%", width: `${Math.round(60 + (p.sales / 4))}%`, background: "linear-gradient(90deg,#0891b2,#06b6d4)", borderRadius: 2 }} />
                    </div>
                  </div>

                  <button style={{ ...S.btn, width: "100%", fontSize: 13, padding: "9px" }}>
                    📊 Set as Recommendation
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "bundles" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0, color: "#fff", fontSize: 16 }}>AI-Generated Product Bundles</h3>
              <button style={S.btn}>➕ Create Bundle</button>
            </div>
            {bundles.map((b, i) => (
              <div key={i} style={S.card}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div>
                    <div style={{ color: "#fff", fontWeight: 800, fontSize: 16, marginBottom: 6 }}>🎁 {b.name}</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {b.items.map((item, j) => (
                        <span key={j} style={{ ...S.tag }}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#22c55e", fontSize: 20, fontWeight: 800 }}>{b.discount} OFF</div>
                    <div style={{ color: "#6060a0", fontSize: 12 }}>bundle discount</div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
                  <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                    <div style={{ color: "#4ade80", fontWeight: 700, fontSize: 14 }}>{b.uplift}</div>
                    <div style={{ color: "#6060a0", fontSize: 11, marginTop: 2 }}>Expected AOV lift</div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                    <div style={{ color: "#22d3ee", fontWeight: 700, fontSize: 14 }}>{b.confidence}%</div>
                    <div style={{ color: "#6060a0", fontSize: 11, marginTop: 2 }}>AI Confidence</div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 12 }}>
                    <div style={{ color: "#8080b0", fontSize: 11, marginBottom: 4 }}>Tags</div>
                    {b.tags.map((t, j) => <span key={j} style={{ ...S.tag, fontSize: 10 }}>{t}</span>)}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  <button style={{ ...S.btn, flex: 1 }}>✅ Activate Bundle</button>
                  <button style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "11px 18px", color: "#8080b0", fontSize: 13, cursor: "pointer" }}>✏️ Edit</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "personas" && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <h3 style={{ margin: "0 0 4px", color: "#fff", fontSize: 16 }}>Customer Personas</h3>
              <p style={{ margin: 0, color: "#6060a0", fontSize: 13 }}>AI-detected buying patterns from your customer data</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {personas.map((p, i) => (
                <div key={i} style={S.card}>
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 16 }}>
                    <img src={p.icon} alt={p.name} style={{ width: 44, height: 44, objectFit: "contain", filter: "drop-shadow(0 0 8px #a855f7)" }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#fff", fontWeight: 800, fontSize: 16, marginBottom: 4 }}>{p.name}</div>
                      <div style={{ color: "#8080b0", fontSize: 13, marginBottom: 8 }}>{p.desc}</div>
                      <div style={{ display: "flex", gap: 16 }}>
                        <div>
                          <span style={{ color: "#6060a0", fontSize: 11 }}>Segment Size</span>
                          <div style={{ color: "#22d3ee", fontWeight: 700, fontSize: 18 }}>{p.size}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div style={{ color: "#6060a0", fontSize: 11, marginBottom: 6 }}>TOP RECOMMENDED PRODUCTS</div>
                    <div style={{ color: "#f0f0ff", fontSize: 13 }}>{p.topProd}</div>
                  </div>
                  <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
                    <button style={{ ...S.btn, flex: 1, fontSize: 13, padding: "9px" }}>🎯 Target This Group</button>
                    <button style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "9px 14px", color: "#8080b0", fontSize: 13, cursor: "pointer" }}>📋 Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "rules" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <h3 style={{ margin: 0, color: "#fff", fontSize: 16 }}>Personalization Rules</h3>
              <button style={S.btn}>➕ New Rule</button>
            </div>
            {rules.map((r, i) => (
              <div key={i} style={{ ...S.card, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
                    <span style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)", borderRadius: 6, padding: "3px 10px", color: "#22d3ee", fontSize: 12 }}>IF: {r.trigger}</span>
                    <span style={{ color: "#6060a0", fontSize: 14 }}>→</span>
                    <span style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 6, padding: "3px 10px", color: "#c084fc", fontSize: 12 }}>THEN: {r.action}</span>
                  </div>
                  <span style={{ color: "#4ade80", fontSize: 12, fontWeight: 700 }}>Revenue lift: {r.lift}</span>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ ...S.badge, background: r.status === "Active" ? "rgba(34,197,94,0.15)" : "rgba(255,255,255,0.06)", color: r.status === "Active" ? "#4ade80" : "#6060a0" }}>
                    {r.status}
                  </span>
                  <button style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)", borderRadius: 8, padding: "6px 14px", color: "#22d3ee", fontSize: 12, cursor: "pointer" }}>
                    {r.status === "Active" ? "⏸ Pause" : "▶ Activate"}
                  </button>
                </div>
              </div>
            ))}

            <div style={{ ...S.card, background: "rgba(6,182,212,0.04)", border: "1px dashed rgba(6,182,212,0.2)", textAlign: "center", padding: 32 }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>⚡</div>
              <div style={{ color: "#22d3ee", fontWeight: 700, marginBottom: 6 }}>Add Custom Rule</div>
              <div style={{ color: "#6060a0", fontSize: 13, marginBottom: 16 }}>Create IF-THEN logic to trigger personalized product recommendations</div>
              <button style={S.btn}>➕ Create Rule</button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

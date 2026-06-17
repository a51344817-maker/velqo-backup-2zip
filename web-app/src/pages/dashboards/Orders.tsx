import { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../../components/DashboardLayout";

interface OrderItem { name: string; qty: number; price: number; }
interface Order {
  id: number;
  order_number: string;
  customer_name?: string;
  customer_phone?: string;
  status: string;
  items: OrderItem[];
  total: number;
  payment_method: string;
  payment_status: string;
  notes?: string;
  created_at: string;
}
interface Stats { total: string; pending: string; delivered: string; cancelled: string; revenue: string; }

const statusColors: Record<string, { bg: string; text: string }> = {
  pending:    { bg: "rgba(245,158,11,0.12)",  text: "#f59e0b" },
  confirmed:  { bg: "rgba(59,130,246,0.12)",  text: "#60a5fa" },
  processing: { bg: "rgba(139,92,246,0.12)",  text: "#a78bfa" },
  shipped:    { bg: "rgba(6,182,212,0.12)",   text: "#22d3ee" },
  delivered:  { bg: "rgba(34,197,94,0.12)",   text: "#22c55e" },
  cancelled:  { bg: "rgba(239,68,68,0.12)",   text: "#ef4444" },
};
const STATUS_FLOW = ["pending","confirmed","processing","shipped","delivered","cancelled"];

const API = (p: string) => `/api/orders${p}`;
const apiFetch = (url: string, opts?: RequestInit) =>
  fetch(url, { credentials: "include", headers: { "Content-Type": "application/json" }, ...opts });

const emptyForm = { customer_name: "", customer_phone: "", customer_address: "", payment_method: "bKash", notes: "" };

export default function OrdersDash() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats]   = useState<Stats | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm]     = useState(emptyForm);
  const [items, setItems]   = useState<OrderItem[]>([{ name: "", qty: 1, price: 0 }]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg]       = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const loadData = useCallback(async () => {
    const params = new URLSearchParams();
    if (filter !== "all") params.set("status", filter);
    if (search) params.set("search", search);
    const [oRes, sRes] = await Promise.all([
      apiFetch(`${API("?")}${params}`),
      apiFetch(API("/stats")),
    ]);
    if (oRes.ok) setOrders(await oRes.json());
    if (sRes.ok) setStats(await sRes.json());
  }, [filter, search]);

  useEffect(() => { loadData(); }, [loadData]);

  const addItem = () => setItems(i => [...i, { name: "", qty: 1, price: 0 }]);
  const removeItem = (idx: number) => setItems(i => i.filter((_, j) => j !== idx));
  const updateItem = (idx: number, k: keyof OrderItem, v: string) =>
    setItems(it => it.map((x, j) => j === idx ? { ...x, [k]: k === "name" ? v : Number(v) } : x));

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);

  const saveOrder = async () => {
    if (!form.customer_name || items.some(i => !i.name)) {
      setMsg({ type: "err", text: "Customer নাম এবং সব item পূরণ করুন" }); return;
    }
    setSaving(true);
    const r = await apiFetch(API(""), {
      method: "POST",
      body: JSON.stringify({ ...form, items, discount: 0 }),
    });
    const data = await r.json();
    setSaving(false);
    if (r.ok) {
      setMsg({ type: "ok", text: `✅ Order ${data.order.order_number} তৈরি হয়েছে! Invoice ও auto-create হয়েছে।` });
      setShowModal(false);
      setForm(emptyForm);
      setItems([{ name: "", qty: 1, price: 0 }]);
      loadData();
    } else {
      setMsg({ type: "err", text: data.error || "Error" });
    }
    setTimeout(() => setMsg(null), 5000);
  };

  const changeStatus = async (id: number, status: string) => {
    await apiFetch(API(`/${id}/status`), { method: "PUT", body: JSON.stringify({ status }) });
    loadData();
  };

  const deleteOrder = async (id: number) => {
    if (!confirm("এই order মুছে ফেলবেন?")) return;
    await apiFetch(API(`/${id}`), { method: "DELETE" });
    loadData();
  };

  return (
    <DashboardLayout title="Order Management">
      {msg && (
        <div style={{
          background: msg.type === "ok" ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
          border: `1px solid ${msg.type === "ok" ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}`,
          borderRadius: 10, padding: "12px 18px", color: msg.type === "ok" ? "#22c55e" : "#ef4444",
          fontSize: 13, marginBottom: 16,
        }}>{msg.text}</div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { l: "মোট Orders",    v: stats?.total     || "—", color: "#7c3aed" },
          { l: "Revenue (৳)",   v: stats ? `৳${Number(stats.revenue).toLocaleString()}` : "—", color: "#22c55e" },
          { l: "Pending",       v: stats?.pending    || "0", color: "#f59e0b" },
          { l: "Delivered",     v: stats?.delivered  || "0", color: "#06b6d4" },
        ].map(s => (
          <div key={s.l} style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.15)", borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8 }}>{s.l}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["all", ...STATUS_FLOW].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? "rgba(139,92,246,0.15)" : "transparent",
              border: `1px solid ${filter === f ? "rgba(139,92,246,0.5)" : "rgba(139,92,246,0.1)"}`,
              color: filter === f ? "#a78bfa" : "#6060a0",
              padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600, textTransform: "capitalize",
            }}>{f === "all" ? "সব" : f}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input
            placeholder="🔍 Order/Customer খুঁজুন..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "7px 12px", color: "#f0f0ff", fontSize: 13, outline: "none", width: 200 }}
          />
          <button onClick={() => setShowModal(true)} style={{
            background: "linear-gradient(135deg,#7c3aed,#6d28d9)", border: "none", borderRadius: 10,
            padding: "8px 18px", color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer",
          }}>+ নতুন Order</button>
        </div>
      </div>

      <div style={{ background: "rgba(15,15,26,0.9)", border: "1px solid rgba(139,92,246,0.12)", borderRadius: 14, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(139,92,246,0.12)" }}>
              {["Order No.", "Customer", "Items", "Total", "Payment", "Status", "Actions"].map(h => (
                <th key={h} style={{ padding: "13px 16px", textAlign: "left", fontSize: 11, color: "#6060a0", fontWeight: 700, letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((o, i) => (
              <tr key={o.id} style={{ borderBottom: "1px solid rgba(139,92,246,0.06)", background: i % 2 === 0 ? "transparent" : "rgba(139,92,246,0.02)" }}>
                <td style={{ padding: "13px 16px", color: "#a78bfa", fontWeight: 700, fontSize: 13 }}>{o.order_number}</td>
                <td style={{ padding: "13px 16px" }}>
                  <div style={{ color: "white", fontWeight: 600, fontSize: 13 }}>{o.customer_name || "—"}</div>
                  <div style={{ color: "#4040a0", fontSize: 11 }}>{o.customer_phone}</div>
                </td>
                <td style={{ padding: "13px 16px", color: "#a0a0c0", fontSize: 12 }}>
                  {(o.items || []).slice(0, 2).map((it, j) => (
                    <div key={j}>{it.name} ×{it.qty}</div>
                  ))}
                  {(o.items || []).length > 2 && <div style={{ color: "#6060a0" }}>+{o.items.length - 2} more</div>}
                </td>
                <td style={{ padding: "13px 16px", color: "white", fontWeight: 700 }}>৳{Number(o.total).toLocaleString()}</td>
                <td style={{ padding: "13px 16px", color: "#8080b0", fontSize: 12 }}>{o.payment_method}</td>
                <td style={{ padding: "13px 16px" }}>
                  <select
                    value={o.status}
                    onChange={e => changeStatus(o.id, e.target.value)}
                    style={{
                      background: statusColors[o.status]?.bg || "rgba(255,255,255,0.05)",
                      color: statusColors[o.status]?.text || "#aaa",
                      border: `1px solid ${statusColors[o.status]?.text || "#aaa"}`,
                      borderRadius: 8, padding: "4px 8px", fontSize: 12, fontWeight: 600,
                      cursor: "pointer", outline: "none",
                    }}
                  >
                    {STATUS_FLOW.map(s => <option key={s} value={s} style={{ background: "#0f0f1a", color: "#f0f0ff" }}>{s}</option>)}
                  </select>
                </td>
                <td style={{ padding: "13px 16px" }}>
                  <button onClick={() => deleteOrder(o.id)} style={{
                    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
                    borderRadius: 6, padding: "4px 10px", color: "#ef4444", fontSize: 12, cursor: "pointer",
                  }}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <div style={{ textAlign: "center", padding: 48, color: "#4040a0" }}>কোনো order নেই। উপরে "+ নতুন Order" চাপুন।</div>
        )}
      </div>

      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ background: "#0f0f1a", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 18, padding: 28, width: "100%", maxWidth: 640, maxHeight: "90vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ margin: 0, color: "#fff", fontSize: 18 }}>📦 নতুন Order তৈরি করুন</h2>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", color: "#6060a0", fontSize: 22, cursor: "pointer" }}>✕</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
              {[
                { l: "Customer Name *", k: "customer_name", ph: "Rahim Ahmed" },
                { l: "Phone", k: "customer_phone", ph: "017XXXXXXXX" },
              ].map(f => (
                <div key={f.k}>
                  <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>{f.l}</div>
                  <input value={(form as any)[f.k]} onChange={e => setForm(x => ({ ...x, [f.k]: e.target.value }))}
                    placeholder={f.ph}
                    style={{ width: "100%", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "9px 12px", color: "#f0f0ff", fontSize: 13, boxSizing: "border-box", outline: "none" }} />
                </div>
              ))}
              <div style={{ gridColumn: "span 2" }}>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Address</div>
                <input value={form.customer_address} onChange={e => setForm(x => ({ ...x, customer_address: e.target.value }))}
                  placeholder="Dhaka, Bangladesh"
                  style={{ width: "100%", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "9px 12px", color: "#f0f0ff", fontSize: 13, boxSizing: "border-box", outline: "none" }} />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8 }}>📦 Items</div>
              {items.map((item, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 70px 100px 36px", gap: 8, marginBottom: 8 }}>
                  <input placeholder="Item নাম" value={item.name} onChange={e => updateItem(i, "name", e.target.value)}
                    style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "8px 10px", color: "#f0f0ff", fontSize: 13, outline: "none" }} />
                  <input type="number" placeholder="Qty" value={item.qty} onChange={e => updateItem(i, "qty", e.target.value)}
                    style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "8px 10px", color: "#f0f0ff", fontSize: 13, outline: "none" }} />
                  <input type="number" placeholder="Price ৳" value={item.price} onChange={e => updateItem(i, "price", e.target.value)}
                    style={{ background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "8px 10px", color: "#f0f0ff", fontSize: 13, outline: "none" }} />
                  <button onClick={() => removeItem(i)} style={{ background: "rgba(239,68,68,0.1)", border: "none", borderRadius: 8, color: "#ef4444", cursor: "pointer", fontSize: 14 }}>✕</button>
                </div>
              ))}
              <button onClick={addItem} style={{ background: "none", border: "1px dashed rgba(139,92,246,0.4)", borderRadius: 8, padding: "7px 14px", color: "#a78bfa", fontSize: 13, cursor: "pointer" }}>+ Item যোগ করুন</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Payment Method</div>
                <select value={form.payment_method} onChange={e => setForm(x => ({ ...x, payment_method: e.target.value }))}
                  style={{ width: "100%", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "9px 12px", color: "#f0f0ff", fontSize: 13, outline: "none" }}>
                  {["bKash","Nagad","Cash","Bank Transfer","Rocket"].map(m => <option key={m} style={{ background: "#0f0f1a" }}>{m}</option>)}
                </select>
              </div>
              <div>
                <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 6 }}>Notes</div>
                <input value={form.notes} onChange={e => setForm(x => ({ ...x, notes: e.target.value }))} placeholder="বিশেষ নোট..."
                  style={{ width: "100%", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8, padding: "9px 12px", color: "#f0f0ff", fontSize: 13, boxSizing: "border-box", outline: "none" }} />
              </div>
            </div>

            <div style={{ background: "rgba(139,92,246,0.08)", borderRadius: 10, padding: "12px 16px", marginBottom: 20, textAlign: "right" }}>
              <span style={{ color: "#6060a0", fontSize: 13 }}>মোট: </span>
              <span style={{ color: "#a78bfa", fontSize: 20, fontWeight: 800 }}>৳{subtotal.toLocaleString()}</span>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={saveOrder} disabled={saving} style={{
                flex: 1, background: "linear-gradient(135deg,#7c3aed,#6d28d9)", border: "none",
                borderRadius: 10, padding: "12px", color: "#fff", fontSize: 14, fontWeight: 700, cursor: saving ? "not-allowed" : "pointer",
              }}>{saving ? "সেভ হচ্ছে..." : "✅ Order সেভ করুন"}</button>
              <button onClick={() => setShowModal(false)} style={{ padding: "12px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#6060a0", fontSize: 14, cursor: "pointer" }}>বাতিল</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

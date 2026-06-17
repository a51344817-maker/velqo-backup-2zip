import { useState, useEffect, useCallback } from "react";
import DashboardLayout from "../components/DashboardLayout";

interface InvItem { name: string; qty: number; price: number; }
interface Invoice {
  id: number;
  invoice_number: string;
  customer_name: string;
  customer_phone: string;
  customer_address?: string;
  items: InvItem[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  status: string;
  due_date?: string;
  paid_at?: string;
  created_at: string;
}
interface Stats { total: string; paid: string; unpaid: string; overdue: string; revenue: string; pending_amount: string; }

const statusColor: Record<string, string> = {
  paid:    "rgba(34,197,94,0.15)",
  unpaid:  "rgba(245,158,11,0.15)",
  overdue: "rgba(239,68,68,0.15)",
};
const statusText: Record<string, string> = {
  paid:    "#4ade80",
  unpaid:  "#fbbf24",
  overdue: "#ef4444",
};

const S: Record<string, React.CSSProperties> = {
  card:  { background: "#0f0f1a", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 16, padding: 24, marginBottom: 20 },
  input: { width: "100%", background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 10, padding: "10px 13px", color: "#f0f0ff", fontSize: 13, boxSizing: "border-box" as const, outline: "none" },
  label: { color: "#a0a0c0", fontSize: 12, display: "block", marginBottom: 6 },
  badge: { display: "inline-block", padding: "3px 10px", borderRadius: 100, fontSize: 11, fontWeight: 700 },
};

const API = (p: string) => `/api/invoices${p}`;
const apiFetch = (url: string, opts?: RequestInit) =>
  fetch(url, { credentials: "include", headers: { "Content-Type": "application/json" }, ...opts });

const emptyForm = { customer_name: "", customer_phone: "", customer_address: "", discount: "0", tax: "0", due_date: "" };

export default function InvoiceBillingDashboard({ onBack }: { onBack?: () => void }) {
  const [tab, setTab]           = useState<"invoices" | "create">("invoices");
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [stats, setStats]       = useState<Stats | null>(null);
  const [form, setForm]         = useState(emptyForm);
  const [items, setItems]       = useState<InvItem[]>([{ name: "", qty: 1, price: 0 }]);
  const [saving, setSaving]     = useState(false);
  const [msg, setMsg]           = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const loadData = useCallback(async () => {
    const [invRes, statsRes] = await Promise.all([
      apiFetch(API("")),
      apiFetch(API("/stats")),
    ]);
    if (invRes.ok) setInvoices(await invRes.json());
    if (statsRes.ok) setStats(await statsRes.json());
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const addItem = () => setItems(i => [...i, { name: "", qty: 1, price: 0 }]);
  const removeItem = (idx: number) => setItems(i => i.filter((_, j) => j !== idx));
  const updateItem = (idx: number, k: keyof InvItem, v: string) =>
    setItems(it => it.map((x, j) => j === idx ? { ...x, [k]: k === "name" ? v : Number(v) } : x));

  const subtotal   = items.reduce((s, i) => s + i.qty * i.price, 0);
  const discountAmt = (subtotal * (Number(form.discount) || 0)) / 100;
  const taxAmt      = (subtotal * (Number(form.tax) || 0)) / 100;
  const total       = subtotal - discountAmt + taxAmt;

  const saveInvoice = async () => {
    if (!form.customer_name || items.some(i => !i.name)) {
      setMsg({ type: "err", text: "Customer নাম এবং সব item পূরণ করুন" }); return;
    }
    setSaving(true);
    const r = await apiFetch(API(""), {
      method: "POST",
      body: JSON.stringify({
        ...form,
        items,
        discount: discountAmt,
        tax: taxAmt,
      }),
    });
    const data = await r.json();
    setSaving(false);
    if (r.ok) {
      setMsg({ type: "ok", text: `✅ Invoice ${data.invoice.invoice_number} তৈরি হয়েছে! WhatsApp-এ send হয়েছে।` });
      setTab("invoices");
      setForm(emptyForm);
      setItems([{ name: "", qty: 1, price: 0 }]);
      loadData();
    } else {
      setMsg({ type: "err", text: data.error || "Error" });
    }
    setTimeout(() => setMsg(null), 5000);
  };

  const markPaid = async (id: number) => {
    await apiFetch(API(`/${id}/paid`), { method: "PUT" });
    loadData();
  };

  const downloadPdf = (id: number) => {
    window.open(`/api/invoices/${id}/pdf`, "_blank");
  };

  const sendWhatsApp = async (inv: Invoice) => {
    if (!inv.customer_phone) { alert("Customer phone নেই"); return; }
    const r = await apiFetch(`/api/whatsapp/send`, {
      method: "POST",
      body: JSON.stringify({
        to: inv.customer_phone,
        message: `আপনার Invoice #${inv.invoice_number}\nAmount: ৳${Number(inv.total).toLocaleString()}\nStatus: ${inv.status}\n${inv.due_date ? `Due: ${new Date(inv.due_date).toLocaleDateString("bn-BD")}` : ""}`,
      }),
    });
    if (r.ok) alert("WhatsApp-এ পাঠানো হয়েছে ✅");
    else alert("WhatsApp connected নেই");
  };

  const getStatus = (inv: Invoice) => {
    if (inv.status === "paid") return "paid";
    if (inv.due_date && new Date(inv.due_date) < new Date()) return "overdue";
    return "unpaid";
  };

  return (
    <DashboardLayout title="Invoice & Billing">
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {onBack && (
          <button onClick={onBack} style={{ background: "none", border: "none", color: "#fbbf24", fontSize: 20, cursor: "pointer", marginBottom: 16 }}>← Back</button>
        )}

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
            { l: "মোট Invoices",  v: stats?.total   || "—", color: "#a855f7" },
            { l: "Paid Revenue",  v: stats ? `৳${Number(stats.revenue).toLocaleString()}` : "—", color: "#22c55e" },
            { l: "Unpaid Amount", v: stats ? `৳${Number(stats.pending_amount).toLocaleString()}` : "—", color: "#f59e0b" },
            { l: "Overdue",       v: stats?.overdue  || "0", color: "#ef4444" },
          ].map(s => (
            <div key={s.l} style={{ background: "#0f0f1a", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 14, padding: 20 }}>
              <div style={{ fontSize: 12, color: "#6060a0", marginBottom: 8 }}>{s.l}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {(["invoices", "create"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "8px 20px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: tab === t ? "rgba(245,158,11,0.15)" : "rgba(255,255,255,0.04)",
              color: tab === t ? "#fbbf24" : "#6060a0",
              borderBottom: `2px solid ${tab === t ? "#f59e0b" : "transparent"}`,
            }}>
              {t === "invoices" ? "📋 সব Invoices" : "➕ নতুন Invoice"}
            </button>
          ))}
        </div>

        {tab === "invoices" && (
          <div style={S.card}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(245,158,11,0.1)" }}>
                    {["Invoice #", "Customer", "Amount", "Date", "Due Date", "Status", "Actions"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 14px", color: "#6060a0", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {invoices.map(inv => {
                    const st = getStatus(inv);
                    return (
                      <tr key={inv.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                        <td style={{ padding: "12px 14px", color: "#fbbf24", fontSize: 13, fontWeight: 700 }}>{inv.invoice_number}</td>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ color: "#f0f0ff", fontWeight: 600, fontSize: 13 }}>{inv.customer_name}</div>
                          <div style={{ color: "#4a4a7a", fontSize: 11 }}>{inv.customer_phone}</div>
                        </td>
                        <td style={{ padding: "12px 14px", color: "#f0f0ff", fontWeight: 700 }}>৳{Number(inv.total).toLocaleString()}</td>
                        <td style={{ padding: "12px 14px", color: "#8080b0", fontSize: 12 }}>{new Date(inv.created_at).toLocaleDateString("en-GB")}</td>
                        <td style={{ padding: "12px 14px", color: st === "overdue" ? "#ef4444" : "#8080b0", fontSize: 12 }}>
                          {inv.due_date ? new Date(inv.due_date).toLocaleDateString("en-GB") : "—"}
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{ ...S.badge, background: statusColor[st] || "rgba(255,255,255,0.05)", color: statusText[st] || "#aaa" }}>
                            {st === "paid" ? "✅ Paid" : st === "overdue" ? "⚠️ Overdue" : "🕐 Unpaid"}
                          </span>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button onClick={() => downloadPdf(inv.id)} title="PDF Download" style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 6, padding: "4px 8px", color: "#fbbf24", fontSize: 12, cursor: "pointer" }}>📄 PDF</button>
                            {st !== "paid" && (
                              <button onClick={() => markPaid(inv.id)} title="Mark Paid" style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 6, padding: "4px 8px", color: "#22c55e", fontSize: 12, cursor: "pointer" }}>✅ Paid</button>
                            )}
                            <button onClick={() => sendWhatsApp(inv)} title="Send WhatsApp" style={{ background: "rgba(37,211,102,0.1)", border: "1px solid rgba(37,211,102,0.2)", borderRadius: 6, padding: "4px 8px", color: "#25d366", fontSize: 12, cursor: "pointer" }}>💬</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {invoices.length === 0 && (
                <div style={{ textAlign: "center", padding: 48, color: "#4040a0" }}>কোনো invoice নেই। "নতুন Invoice" ট্যাব থেকে তৈরি করুন।</div>
              )}
            </div>
          </div>
        )}

        {tab === "create" && (
          <div style={S.card}>
            <h3 style={{ margin: "0 0 20px", color: "#fff", fontSize: 16 }}>🧾 নতুন Invoice তৈরি করুন</h3>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
              {[
                { l: "Customer Name *", k: "customer_name", ph: "Rahim Ahmed" },
                { l: "Phone", k: "customer_phone", ph: "017XXXXXXXX" },
              ].map(f => (
                <div key={f.k}>
                  <label style={S.label}>{f.l}</label>
                  <input style={S.input} value={(form as any)[f.k]} onChange={e => setForm(x => ({ ...x, [f.k]: e.target.value }))} placeholder={f.ph} />
                </div>
              ))}
              <div style={{ gridColumn: "span 2" }}>
                <label style={S.label}>Address</label>
                <input style={S.input} value={form.customer_address} onChange={e => setForm(x => ({ ...x, customer_address: e.target.value }))} placeholder="Dhaka, Bangladesh" />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={S.label}>📦 Line Items</label>
              {items.map((item, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 70px 110px 36px", gap: 8, marginBottom: 8 }}>
                  <input placeholder="Item বিবরণ" value={item.name} onChange={e => updateItem(i, "name", e.target.value)} style={S.input} />
                  <input type="number" placeholder="Qty" value={item.qty} onChange={e => updateItem(i, "qty", e.target.value)} style={S.input} />
                  <input type="number" placeholder="Price ৳" value={item.price} onChange={e => updateItem(i, "price", e.target.value)} style={S.input} />
                  <button onClick={() => removeItem(i)} style={{ background: "rgba(239,68,68,0.1)", border: "none", borderRadius: 8, color: "#ef4444", cursor: "pointer" }}>✕</button>
                </div>
              ))}
              <button onClick={addItem} style={{ background: "none", border: "1px dashed rgba(245,158,11,0.3)", borderRadius: 8, padding: "7px 14px", color: "#fbbf24", fontSize: 13, cursor: "pointer", marginTop: 4 }}>+ Item যোগ করুন</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
              <div>
                <label style={S.label}>Discount %</label>
                <input type="number" style={S.input} value={form.discount} onChange={e => setForm(x => ({ ...x, discount: e.target.value }))} placeholder="0" />
              </div>
              <div>
                <label style={S.label}>Tax %</label>
                <input type="number" style={S.input} value={form.tax} onChange={e => setForm(x => ({ ...x, tax: e.target.value }))} placeholder="0" />
              </div>
              <div>
                <label style={S.label}>Due Date</label>
                <input type="date" style={S.input} value={form.due_date} onChange={e => setForm(x => ({ ...x, due_date: e.target.value }))} />
              </div>
            </div>

            <div style={{ background: "rgba(245,158,11,0.06)", borderRadius: 10, padding: "14px 18px", marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#8080b0", fontSize: 13, marginBottom: 6 }}>
                <span>Subtotal:</span><span>৳{subtotal.toLocaleString()}</span>
              </div>
              {discountAmt > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", color: "#ef4444", fontSize: 13, marginBottom: 6 }}>
                  <span>Discount ({form.discount}%):</span><span>- ৳{discountAmt.toLocaleString()}</span>
                </div>
              )}
              {taxAmt > 0 && (
                <div style={{ display: "flex", justifyContent: "space-between", color: "#8080b0", fontSize: 13, marginBottom: 6 }}>
                  <span>Tax ({form.tax}%):</span><span>+ ৳{taxAmt.toLocaleString()}</span>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", color: "#fbbf24", fontSize: 18, fontWeight: 800, borderTop: "1px solid rgba(245,158,11,0.15)", paddingTop: 10 }}>
                <span>Total:</span><span>৳{total.toLocaleString()}</span>
              </div>
            </div>

            <button onClick={saveInvoice} disabled={saving} style={{
              width: "100%", background: "linear-gradient(135deg,#d97706,#b45309)", border: "none",
              borderRadius: 10, padding: "12px", color: "#fff", fontSize: 14, fontWeight: 700,
              cursor: saving ? "not-allowed" : "pointer",
            }}>{saving ? "তৈরি হচ্ছে..." : "🧾 Invoice তৈরি করুন"}</button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

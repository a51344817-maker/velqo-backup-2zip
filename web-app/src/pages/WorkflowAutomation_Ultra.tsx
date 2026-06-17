import { useState, useRef, useEffect } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import DashboardLayout from "../components/DashboardLayout";

const injectStyles = () => {
  if (document.getElementById("wfa-ultra-styles")) return;
  const s = document.createElement("style");
  s.id = "wfa-ultra-styles";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&family=Sora:wght@400;600;700;800&display=swap');
    @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.3;transform:scale(.75)} }
    @keyframes slide-up  { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    @keyframes toast-in  { from{opacity:0;transform:translateX(-50%) translateY(-14px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }
    @keyframes glow-ring { 0%,100%{box-shadow:0 0 14px rgba(0,180,255,.25)} 50%{box-shadow:0 0 28px rgba(0,200,255,.5)} }
    .u-card:hover  { border-color:rgba(0,190,255,.24)!important; box-shadow:0 6px 28px rgba(0,0,0,.55)!important; }
    .u-btn:hover   { box-shadow:0 0 20px rgba(0,140,255,.32); transform:translateY(-1px); }
    .u-row:hover   { background:rgba(0,150,255,.04)!important; }
    .u-tab:hover   { color:#7dd3fc!important; }
    .u-qbtn:hover  { background:rgba(0,160,255,.14)!important; color:#7dd3fc!important; }
    .u-send:hover  { box-shadow:0 0 16px rgba(0,120,255,.45); }
    .u-sel:hover   { transform:translateY(-1px); }
    .u-crm:hover   { background:rgba(0,140,255,.05)!important; border-color:rgba(0,160,255,.18)!important; }
    .u-ord:hover   { background:rgba(0,140,255,.05)!important; }
    ::-webkit-scrollbar { width:3px; height:3px; }
    ::-webkit-scrollbar-thumb { background:rgba(0,160,255,.18); border-radius:2px; }
  `;
  document.head.appendChild(s);
};

const ICONS = {
  facebook:  <svg viewBox="0 0 24 24" fill="#1877F2" width="100%" height="100%"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  instagram: <svg viewBox="0 0 24 24" width="100%" height="100%"><defs><radialGradient id="ig2" cx="30%" cy="107%" r="150%"><stop offset="0%" stopColor="#fdf497"/><stop offset="45%" stopColor="#fd5949"/><stop offset="60%" stopColor="#d6249f"/><stop offset="90%" stopColor="#285AEB"/></radialGradient></defs><path fill="url(#ig2)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162S8.597 18.163 12 18.163s6.162-2.759 6.162-6.162S15.403 5.838 12 5.838zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
  whatsapp:  <svg viewBox="0 0 24 24" fill="#25D366" width="100%" height="100%"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
  telegram:  <svg viewBox="0 0 24 24" fill="#0088CC" width="100%" height="100%"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>,
  tiktok:    <svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#fff" d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.26 8.26 0 004.83 1.55V6.78a4.85 4.85 0 01-1.06-.09z"/></svg>,
  youtube:   <svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  bkash:     <svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" rx="20" fill="#E2136E"/><text x="50" y="65" textAnchor="middle" fill="white" fontSize="30" fontWeight="900" fontFamily="Arial">bK</text></svg>,
  nagad:     <svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" rx="20" fill="#F26522"/><text x="50" y="63" textAnchor="middle" fill="white" fontSize="22" fontWeight="900" fontFamily="Arial">Nagad</text></svg>,
  email:     <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#EA4335" strokeWidth="1.8"/><path d="M22 6l-10 7L2 6" stroke="#EA4335" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  sms:       <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="#7C3AED"/><path d="M7 9h10M7 13h7" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  sheets:    <svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M14 2H6C4.9 2 4 2.9 4 4v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6z" fill="#34A853"/><path d="M14 2v6h6" fill="#23863F"/><rect x="7" y="13" width="4" height="1.5" rx=".75" fill="white"/><rect x="7" y="16" width="6" height="1.5" rx=".75" fill="white"/><rect x="13" y="13" width="4" height="1.5" rx=".75" fill="white"/></svg>,
  zapier:    <svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#FF4A00" d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.36 18.36l-3.6-3.6 1.44-1.44 2.16 2.16 4.32-4.32 1.44 1.44-5.76 5.76zM12 9a3 3 0 110-6 3 3 0 010 6z"/></svg>,
  order:     <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.4 5h12.8" stroke="#6366F1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9" cy="20" r="1.2" fill="#6366F1"/><circle cx="17" cy="20" r="1.2" fill="#6366F1"/></svg>,
  invoice:   <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="#F59E0B" strokeWidth="1.8"/><path d="M14 2v6h6M8 13h8M8 17h5" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  lead:      <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><circle cx="12" cy="8" r="4" stroke="#0EA5E9" strokeWidth="1.8"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  product:   <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="#8B5CF6" strokeWidth="1.8"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" stroke="#8B5CF6" strokeWidth="1.5"/></svg>,
  chatbot:   <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><rect x="2" y="6" width="20" height="14" rx="3" stroke="#EC4899" strokeWidth="1.8"/><path d="M8 10h8M8 14h5" stroke="#EC4899" strokeWidth="1.6" strokeLinecap="round"/><path d="M8 6V4a4 4 0 018 0v2" stroke="#EC4899" strokeWidth="1.5"/><circle cx="12" cy="3" r="1" fill="#EC4899"/></svg>,
  delivery:  <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8z" stroke="#0EA5E9" strokeWidth="1.8" strokeLinejoin="round"/><circle cx="5.5" cy="18.5" r="2.5" stroke="#0EA5E9" strokeWidth="1.6"/><circle cx="18.5" cy="18.5" r="2.5" stroke="#0EA5E9" strokeWidth="1.6"/></svg>,
  check:     <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><circle cx="12" cy="12" r="10" fill="#22c55e" opacity=".15"/><path d="M6 12l4 4 8-8" stroke="#22c55e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  error:     <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><circle cx="12" cy="12" r="10" fill="#ef4444" opacity=".15"/><path d="M12 8v4M12 16h.01" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round"/></svg>,
  star:      <svg viewBox="0 0 24 24" fill="#F59E0B" width="100%" height="100%"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>,
  camera:    <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" stroke="#60a5fa" strokeWidth="1.8"/><circle cx="12" cy="13" r="4" stroke="#60a5fa" strokeWidth="1.6"/></svg>,
  lightning: <svg viewBox="0 0 24 24" fill="#F59E0B" width="100%" height="100%"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  trash:     <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  clock:     <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><circle cx="12" cy="12" r="10" stroke="#8B5CF6" strokeWidth="1.8"/><path d="M12 6v6l4 2" stroke="#8B5CF6" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  back:      <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M19 12H5M12 19l-7-7 7-7" stroke="#60b8d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  phone:     <svg viewBox="0 0 24 24" fill="none" width="100%" height="100%"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.95 11.5 19.79 19.79 0 01.88 2.86 2 2 0 012.88.68h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.37a16 16 0 006.29 6.29l1.05-1.05a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="#34d399" strokeWidth="1.8"/></svg>,
};

const I = ({ name, size = 22 }) => (
  <span style={{ display:"inline-flex", width:size, height:size, flexShrink:0 }}>
    {ICONS[name] || <svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="12" r="9" stroke="#334155" strokeWidth="1.5" fill="none"/></svg>}
  </span>
);

const PLATFORMS = [
  { id:"facebook",  name:"Facebook",      cat:"সোশ্যাল মিডিয়া", color:"#1877F2", icon:"facebook",  desc:"Auto comment reply, Messenger",  fields:[{key:"pageToken",label:"Page Access Token",ph:"এখানে বসাবেন..."},{key:"pageId",label:"Page ID",ph:"এখানে বসাবেন..."}] },
  { id:"instagram", name:"Instagram",     cat:"সোশ্যাল মিডিয়া", color:"#E1306C", icon:"instagram", desc:"DM auto-reply, story reply",      fields:[{key:"accessToken",label:"Access Token",ph:"এখানে বসাবেন..."},{key:"businessId",label:"Business ID",ph:"এখানে বসাবেন..."}] },
  { id:"whatsapp",  name:"WhatsApp",      cat:"সোশ্যাল মিডিয়া", color:"#25D366", icon:"whatsapp",  desc:"Auto reply, keyword triggers",   fields:[{key:"apiKey",label:"API Key",ph:"এখানে বসাবেন..."},{key:"phoneId",label:"Phone Number ID",ph:"এখানে বসাবেন..."}] },
  { id:"telegram",  name:"Telegram",      cat:"সোশ্যাল মিডিয়া", color:"#0088CC", icon:"telegram",  desc:"Bot, auto reply, broadcast",     fields:[{key:"botToken",label:"Bot Token",ph:"এখানে বসাবেন..."},{key:"chatId",label:"Chat ID",ph:"এখানে বসাবেন..."}] },
  { id:"tiktok",    name:"TikTok",        cat:"সোশ্যাল মিডিয়া", color:"#e2e8f0", icon:"tiktok",    desc:"Auto post, hashtag",              fields:[{key:"apiKey",label:"API Key",ph:"এখানে বসাবেন..."}] },
  { id:"youtube",   name:"YouTube",       cat:"সোশ্যাল মিডিয়া", color:"#FF0000", icon:"youtube",   desc:"Auto schedule, comment reply",   fields:[{key:"apiKey",label:"API Key",ph:"এখানে বসাবেন..."}] },
  { id:"bkash",     name:"bKash",         cat:"পেমেন্ট",         color:"#E2136E", icon:"bkash",     desc:"Merchant payment API",           fields:[{key:"username",label:"Username",ph:"এখানে বসাবেন..."},{key:"appKey",label:"App Key",ph:"এখানে বসাবেন..."},{key:"appSecret",label:"App Secret",ph:"এখানে বসাবেন..."}] },
  { id:"nagad",     name:"Nagad",         cat:"পেমেন্ট",         color:"#F26522", icon:"nagad",     desc:"Merchant API",                   fields:[{key:"merchantId",label:"Merchant ID",ph:"এখানে বসাবেন..."},{key:"merchantKey",label:"Merchant Key",ph:"এখানে বসাবেন..."}] },
  { id:"email",     name:"Email / SMTP",  cat:"যোগাযোগ",         color:"#EA4335", icon:"email",     desc:"Gmail / SMTP campaigns",         fields:[{key:"email",label:"Email",ph:"you@gmail.com"},{key:"appPassword",label:"App Password",ph:"xxxx xxxx xxxx"}] },
  { id:"sms",       name:"SMS",           cat:"যোগাযোগ",         color:"#7C3AED", icon:"sms",       desc:"SSL Wireless SMS",               fields:[{key:"apiToken",label:"SSL Token",ph:"এখানে বসাবেন..."},{key:"sid",label:"Sender ID",ph:"YourBrand"}] },
  { id:"sheets",    name:"Google Sheets", cat:"প্রোডাক্টিভিটি",  color:"#34A853", icon:"sheets",    desc:"Auto data entry & tracking",     fields:[{key:"sheetId",label:"Spreadsheet ID",ph:"1BxiMVs0XRA..."}] },
  { id:"zapier",    name:"Zapier",        cat:"প্রোডাক্টিভিটি",  color:"#FF4A00", icon:"zapier",    desc:"Connect 5000+ apps",             fields:[{key:"webhookUrl",label:"Webhook URL",ph:"https://hooks.zapier.com/..."}] },
];

const TRIGGERS = [
  {id:"bkash_pay",  label:"bKash Payment",    icon:"bkash",    color:"#E2136E"},
  {id:"nagad_pay",  label:"Nagad Payment",    icon:"nagad",    color:"#F26522"},
  {id:"fb_message", label:"Facebook Message", icon:"facebook", color:"#1877F2"},
  {id:"fb_comment", label:"Facebook Comment", icon:"facebook", color:"#1877F2"},
  {id:"ig_dm",      label:"Instagram DM",     icon:"instagram",color:"#E1306C"},
  {id:"ig_comment", label:"Instagram Comment",icon:"instagram",color:"#E1306C"},
  {id:"wa_message", label:"WhatsApp Message", icon:"whatsapp", color:"#25D366"},
  {id:"new_order",  label:"New Order Created",icon:"order",    color:"#6366F1"},
  {id:"lead_added", label:"New Lead Added",   icon:"lead",     color:"#0EA5E9"},
  {id:"schedule",   label:"Scheduled Time",   icon:"clock",    color:"#8B5CF6"},
];

const ACTIONS = [
  {id:"send_wa",        label:"WhatsApp Message",  icon:"whatsapp",  color:"#25D366"},
  {id:"fb_reply",       label:"Facebook Reply",    icon:"facebook",  color:"#1877F2"},
  {id:"ig_reply",       label:"Instagram Reply",   icon:"instagram", color:"#E1306C"},
  {id:"tg_notify",      label:"Telegram Alert",    icon:"telegram",  color:"#0088CC"},
  {id:"send_sms",       label:"Send SMS",          icon:"sms",       color:"#7C3AED"},
  {id:"create_order",   label:"Create Order",      icon:"order",     color:"#6366F1"},
  {id:"create_invoice", label:"Generate Invoice",  icon:"invoice",   color:"#F59E0B"},
  {id:"save_lead",      label:"Save Lead",         icon:"lead",      color:"#0EA5E9"},
  {id:"sheets_entry",   label:"Google Sheets",     icon:"sheets",    color:"#34A853"},
  {id:"ai_recommend",   label:"AI Recommend",      icon:"product",   color:"#8B5CF6"},
  {id:"chatbot_reply",  label:"AI Chatbot Reply",  icon:"chatbot",   color:"#EC4899"},
  {id:"zapier_hook",    label:"Zapier Webhook",    icon:"zapier",    color:"#FF4A00"},
];

const TEMPLATES = [
  {id:"t1",name:"bKash → সব Channel Confirm",  icon:"bkash",    color:"#E2136E",desc:"bKash → WA+FB+IG+TG + Order + Invoice",trigger:"bkash_pay", actions:["send_wa","fb_reply","ig_reply","tg_notify","create_order","create_invoice","save_lead","sheets_entry"]},
  {id:"t2",name:"Nagad → সব Channel Confirm",  icon:"nagad",    color:"#F26522",desc:"Nagad → সব channel confirm + order",   trigger:"nagad_pay", actions:["send_wa","fb_reply","ig_reply","tg_notify","create_order","create_invoice","save_lead"]},
  {id:"t3",name:"Facebook Message → Auto",      icon:"facebook", color:"#1877F2",desc:"FB message → AI + lead save + notify", trigger:"fb_message",actions:["fb_reply","chatbot_reply","save_lead","tg_notify"]},
  {id:"t4",name:"Instagram DM → Auto Handle",  icon:"instagram",color:"#E1306C",desc:"IG DM → auto reply + lead + alert",    trigger:"ig_dm",     actions:["ig_reply","chatbot_reply","save_lead","tg_notify"]},
  {id:"t5",name:"WhatsApp → Auto Reply",        icon:"whatsapp", color:"#25D366",desc:"WhatsApp → AI auto reply + lead save", trigger:"wa_message",actions:["send_wa","chatbot_reply","save_lead"]},
  {id:"t6",name:"New Order → Complete Flow",    icon:"order",    color:"#6366F1",desc:"Order → invoice + WA + Sheets + AI",  trigger:"new_order", actions:["create_invoice","send_wa","tg_notify","sheets_entry","ai_recommend"]},
];

const INIT_WF = [
  {id:1,name:"bKash Payment → সব Channel Confirm",active:true, triggerId:"bkash_pay", actionIds:["send_wa","fb_reply","ig_reply","tg_notify","create_order","create_invoice","save_lead","sheets_entry"],runs:47,  last:"২ মিনিট আগে"},
  {id:2,name:"Facebook Message → Auto Handle",    active:true, triggerId:"fb_message",actionIds:["fb_reply","chatbot_reply","save_lead","tg_notify"],                                                  runs:128, last:"১০ মিনিট আগে"},
  {id:3,name:"New Order → Complete Flow",          active:false,triggerId:"new_order", actionIds:["create_invoice","send_wa","tg_notify","sheets_entry","ai_recommend"],                               runs:0,   last:"কখনো না"},
];

const INIT_PRODS = [
  {id:1,code:"PRD-001",name:"Blue Cotton T-Shirt",price:850, stock:42, desc:"সুতির নরম কাপড়",sizes:"S,M,L,XL",  colors:"নীল,সাদা,কালো"},
  {id:2,code:"PRD-002",name:"Organic Face Cream", price:650, stock:120,desc:"১০০% অর্গানিক",  sizes:"50ml,100ml",colors:""},
  {id:3,code:"PRD-003",name:"Smart Watch BD",      price:4500,stock:15, desc:"বাংলা ডিসপ্লে", sizes:"",          colors:"কালো,সিলভার"},
];

const INIT_ORDERS = [
  {id:"ORD-001",customer:"রফিক আহমেদ",  phone:"01711-000001",product:"Blue Cotton T-Shirt",qty:2,amount:1700,status:"delivered",  channel:"facebook", date:"আজ ১০:৩০"},
  {id:"ORD-002",customer:"মনা ইসলাম",   phone:"01822-000002",product:"Organic Face Cream", qty:1,amount:650, status:"shipped",    channel:"instagram",date:"আজ ০৯:১৫"},
  {id:"ORD-003",customer:"করিম হোসেন",  phone:"01933-000003",product:"Smart Watch BD",     qty:1,amount:4500,status:"processing", channel:"whatsapp", date:"গতকাল"},
  {id:"ORD-004",customer:"সুমাইয়া বেগম",phone:"01644-000004",product:"Blue Cotton T-Shirt",qty:3,amount:2550,status:"pending",    channel:"facebook", date:"গতকাল"},
  {id:"ORD-005",customer:"আরিফ খান",    phone:"01755-000005",product:"Organic Face Cream", qty:2,amount:1300,status:"delivered",  channel:"telegram", date:"২ দিন আগে"},
];

const INIT_LEADS = [
  {id:1,name:"তানভীর রহমান", phone:"01811-111001",source:"Facebook",  status:"hot",  note:"Smart Watch কিনতে চায়",          date:"আজ"},
  {id:2,name:"রিমা আক্তার",  phone:"01922-222002",source:"Instagram", status:"warm", note:"Face Cream দাম জানতে চায়",      date:"আজ"},
  {id:3,name:"শাকিল মাহমুদ", phone:"01633-333003",source:"WhatsApp",  status:"cold", note:"T-Shirt size জিজ্ঞেস করেছিল",   date:"গতকাল"},
  {id:4,name:"নুসরাত জাহান", phone:"01744-444004",source:"Telegram",  status:"hot",  note:"অর্ডার করতে চায়",               date:"গতকাল"},
  {id:5,name:"ইমরান হোসেন",  phone:"01555-555005",source:"Facebook",  status:"warm", note:"একাধিক পণ্য কিনতে আগ্রহী",     date:"২ দিন আগে"},
];

const INIT_LOGS = [
  {id:1,event:"bKash Payment ৳৮৫০",       action:"WA+FB+IG confirm পাঠানো হয়েছে",  status:"success",time:"২ মিনিট আগে"},
  {id:2,event:"Facebook Message — Rafiq", action:"AI auto reply দেওয়া হয়েছে",      status:"success",time:"১০ মিনিট আগে"},
  {id:3,event:"Order Delivered #ORD-045", action:"Review request SMS পাঠানো হয়েছে", status:"success",time:"১ ঘণ্টা আগে"},
  {id:4,event:"Instagram DM — Mona",      action:"Auto reply + Lead save হয়েছে",    status:"success",time:"২ ঘণ্টা আগে"},
  {id:5,event:"New Order #ORD-046",        action:"Invoice তৈরি + WA confirm",        status:"success",time:"৩ ঘণ্টা আগে"},
  {id:6,event:"Google Sheets entry",       action:"Sheets connected না",              status:"error",  time:"৪ ঘণ্টা আগে"},
];

const SALES_DATA = [
  {day:"শনি",sales:4200,orders:6},{day:"রবি",sales:6800,orders:10},{day:"সোম",sales:5100,orders:7},
  {day:"মঙ্গল",sales:9200,orders:13},{day:"বুধ",sales:7400,orders:11},{day:"বৃহ",sales:11000,orders:16},{day:"শুক্র",sales:8500,orders:12},
];

const CH_DATA = [
  {ch:"Facebook",v:42},{ch:"Instagram",v:28},{ch:"WhatsApp",v:18},{ch:"Telegram",v:8},{ch:"অন্যান্য",v:4},
];

const AUTO_FLOWS = [
  {title:"Customer Message করলে",color:"#1877F2",steps:[{icon:"facebook",label:"FB/IG/WA message",color:"#1877F2"},{icon:"chatbot",label:"AI auto reply",color:"#EC4899"},{icon:"lead",label:"Lead save",color:"#0EA5E9"},{icon:"telegram",label:"Admin alert",color:"#0088CC"}]},
  {title:"Payment হলে",          color:"#E2136E",steps:[{icon:"bkash",label:"bKash/Nagad payment",color:"#E2136E"},{icon:"whatsapp",label:"WA confirm",color:"#25D366"},{icon:"order",label:"Order তৈরি",color:"#6366F1"},{icon:"invoice",label:"Invoice",color:"#F59E0B"},{icon:"sms",label:"SMS confirm",color:"#7C3AED"}]},
  {title:"Order Ship হলে",       color:"#0EA5E9",steps:[{icon:"delivery",label:"Order ship",color:"#0EA5E9"},{icon:"sms",label:"Tracking SMS",color:"#7C3AED"},{icon:"whatsapp",label:"WA update",color:"#25D366"}]},
  {title:"Delivery হলে",         color:"#22c55e",steps:[{icon:"check",label:"Delivery confirm",color:"#22c55e"},{icon:"whatsapp",label:"পণ্য পেয়েছেন? WA",color:"#25D366"},{icon:"star",label:"Review request",color:"#F59E0B"},{icon:"product",label:"AI suggest",color:"#8B5CF6"}]},
];

const QUICK = ["কি পণ্য আছে?","PRD-001 দাম?","অর্ডার দিতে চাই","ডেলিভারি কতদিন?","bKash নম্বর?"];
const genOID = (n) => `ORD-${String(n).padStart(3,"0")}`;
const genPID = (n) => `PRD-${String(n).padStart(3,"0")}`;

const C = {
  bg:"#030a14",sur:"rgba(5,14,32,.97)",bdr:"rgba(0,160,255,.1)",
  acc:"#00c8ff",accD:"#0088bb",txt:"#c8e4f8",txtD:"#2a5a7a",txtM:"#6aaac8",
  grn:"#22c55e",red:"#ef4444",mono:"'IBM Plex Mono',monospace",body:"'Sora',system-ui,sans-serif",
};

const ST_COLOR = {delivered:"#22c55e",shipped:"#0EA5E9",processing:"#F59E0B",pending:"#f87171"};
const ST_BN    = {delivered:"ডেলিভারি হয়েছে",shipped:"পাঠানো হয়েছে",processing:"প্রসেস হচ্ছে",pending:"অপেক্ষায়"};
const LC = {hot:"#f87171",warm:"#fb923c",cold:"#60a5fa"};

const bdg = (c) => ({background:c+"18",color:c,border:`1px solid ${c}28`,borderRadius:4,padding:"2px 8px",fontSize:9,fontWeight:700,display:"inline-flex",alignItems:"center",gap:3,fontFamily:C.mono,letterSpacing:1});
const tog = (on) => ({width:40,height:22,borderRadius:11,position:"relative",cursor:"pointer",background:on?"rgba(0,200,255,.22)":"rgba(0,160,255,.05)",border:`1px solid ${on?"rgba(0,190,255,.38)":"rgba(0,160,255,.1)"}`,transition:"all .3s",flexShrink:0});
const dot = (on) => ({position:"absolute",top:3,left:on?20:4,width:14,height:14,borderRadius:"50%",background:on?"#00ccff":"#2a5a7a",boxShadow:on?"0 0 6px #00ccff":"none",transition:"left .2s"});

const TT = ({active,payload,label}) => {
  if(!active||!payload?.length) return null;
  return <div style={{background:"rgba(4,12,30,.98)",border:"1px solid rgba(0,160,255,.18)",borderRadius:7,padding:"8px 12px",fontFamily:C.mono,fontSize:11}}><div style={{color:C.txtM,marginBottom:3}}>{label}</div>{payload.map((p,i)=><div key={i} style={{color:p.color,fontWeight:700}}>{p.value?.toLocaleString()}</div>)}</div>;
};

const TABS = [
  {k:"dashboard",l:"Dashboard"},{k:"workflows",l:"Workflows"},{k:"templates",l:"Templates"},
  {k:"flow",l:"Auto Flow"},{k:"chat",l:"AI Chat"},{k:"products",l:"Products"},
  {k:"orders",l:"Orders"},{k:"crm",l:"CRM"},{k:"analytics",l:"Analytics"},
  {k:"platforms",l:"Connect"},{k:"logs",l:"Logs"},
];

export default function WorkflowAutomation({ onBack }: { onBack: () => void }) {
  const [tab, setTab]     = useState("dashboard");
  const [plats, setPlats] = useState(() => { const s={}; PLATFORMS.forEach(p=>{s[p.id]={connected:false,enabled:true,creds:{}}}); return s; });
  const [wfs, setWfs]     = useState(INIT_WF);
  const [prods, setProds] = useState(INIT_PRODS);
  const [orders, setOrders] = useState(INIT_ORDERS);
  const [leads, setLeads]   = useState(INIT_LEADS);
  const [msgs, setMsgs]     = useState([{role:"ai",text:"আসসালামুয়ালাইকুম! 👋 আমি আপনার AI Sales Assistant।\n\nআমি যা করতে পারি:\n• পণ্যের দাম, stock, সাইজ বলা\n• অর্ডার নেওয়া ও confirm করা\n• Payment guide করা\n• Product suggest করা\n\nছবি পাঠালেও চিনতে পারব!"}]);
  const [chatIn, setChatIn]   = useState("");
  const [chatLoad, setChatLoad] = useState(false);
  const [conModal, setConModal] = useState(null);
  const [creds, setCreds]       = useState({});
  const [showBld, setShowBld]   = useState(false);
  const [bldStep, setBldStep]   = useState(1);
  const [newWF, setNewWF]       = useState({name:"",triggerId:null,actionIds:[]});
  const [showAddP, setShowAddP] = useState(false);
  const [newP, setNewP]         = useState({name:"",price:"",stock:"",desc:"",sizes:"",colors:""});
  const [showAddO, setShowAddO] = useState(false);
  const [newO, setNewO]         = useState({customer:"",phone:"",product:"",qty:"1",amount:"",channel:"facebook"});
  const [lfil, setLfil]         = useState("all");
  const [toast, setToast]       = useState("");
  const fRef = useRef(); const mEnd = useRef();

  useEffect(()=>{injectStyles();},[]);
  useEffect(()=>{mEnd.current?.scrollIntoView({behavior:"smooth"});},[msgs]);

  const boom = (m) => {setToast(m);setTimeout(()=>setToast(""),2800);};
  const conn  = Object.values(plats).filter(p=>p.connected).length;
  const actWF = wfs.filter(w=>w.active).length;
  const runs  = wfs.reduce((s,w)=>s+w.runs,0);
  const rev   = orders.reduce((s,o)=>s+o.amount,0);
  const cats  = [...new Set(PLATFORMS.map(p=>p.cat))];
  const gT    = (id) => TRIGGERS.find(t=>t.id===id);
  const gA    = (id) => ACTIONS.find(a=>a.id===id);
  const fLeads = lfil==="all"?leads:leads.filter(l=>l.status===lfil);

  const toggleA = (id) => setNewWF(p=>({...p,actionIds:p.actionIds.includes(id)?p.actionIds.filter(x=>x!==id):[...p.actionIds,id]}));

  const saveWF = () => {
    if(!newWF.name||!newWF.triggerId||!newWF.actionIds.length) return;
    setWfs(p=>[...p,{id:Date.now(),name:newWF.name,active:true,triggerId:newWF.triggerId,actionIds:newWF.actionIds,runs:0,last:"এখনো না"}]);
    setShowBld(false);setBldStep(1);setNewWF({name:"",triggerId:null,actionIds:[]});
    boom("✓ Workflow সেভ ও চালু হয়েছে!");
  };

  const applyT = (t) => {
    if(wfs.some(w=>w.name===t.name)){boom("ইতোমধ্যে চালু আছে!");return;}
    setWfs(p=>[...p,{id:Date.now(),name:t.name,active:true,triggerId:t.trigger,actionIds:t.actions,runs:0,last:"এখনো না"}]);
    boom("✓ "+t.name+" চালু হয়েছে!");
  };

  const addOrder = () => {
    if(!newO.customer||!newO.product) return;
    setOrders(p=>[{id:genOID(p.length+1),customer:newO.customer,phone:newO.phone,product:newO.product,qty:+newO.qty,amount:+newO.amount,status:"pending",channel:newO.channel,date:"এখনই"},...p]);
    setNewO({customer:"",phone:"",product:"",qty:"1",amount:"",channel:"facebook"});
    setShowAddO(false);boom("✓ অর্ডার যোগ হয়েছে!");
  };

  const addProd = () => {
    if(!newP.name||!newP.price) return;
    const id=prods.length+1;
    setProds(p=>[...p,{id,code:genPID(id),name:newP.name,price:+newP.price,stock:+newP.stock||0,desc:newP.desc,sizes:newP.sizes,colors:newP.colors}]);
    setNewP({name:"",price:"",stock:"",desc:"",sizes:"",colors:""});
    setShowAddP(false);boom("✓ পণ্য যোগ হয়েছে!");
  };

  const buildSys = () => {
    const list = prods.map(p=>`Code:${p.code}|নাম:${p.name}|দাম:৳${p.price}|Stock:${p.stock}|${p.desc}${p.sizes?`|সাইজ:${p.sizes}`:""}${p.colors?`|রঙ:${p.colors}`:""}`).join("\n");
    return `তুমি একটি বাংলাদেশী online shop-এর AI Sales Assistant। সব সময় বাংলায় কথা বলো।\n\nপণ্য:\n${list}\n\nPayment: bKash ও Nagad। ঢাকায় ৳৬০ ডেলিভারি ১-২ দিন, বাইরে ৳১২০ ৩-৫ দিন।\n\nনিয়ম: "ভাই","আপু","জি" দিয়ে friendly কথা বলো। অর্ডার নিতে চাইলে নাম+ফোন+পণ্য+সাইজ/রঙ নাও তারপর bKash/Nagad নম্বর দাও। Stock কম হলে "মাত্র X টা বাকি!" বলো। ছবি দিলে পণ্যের সাথে মিলিয়ে বলো।`;
  };

  const send = async (txt, img) => {
    if(!txt.trim()&&!img) return;
    setMsgs(p=>[...p,{role:"user",text:txt||"ছবি পাঠালাম",image:img}]);
    setChatIn("");setChatLoad(true);
    try {
      const hist = msgs.map(m=>({role:m.role==="ai"?"assistant":"user",content:m.image?[{type:"image",source:{type:"base64",media_type:"image/jpeg",data:m.image}},{type:"text",text:m.text||"এটা কি?"}]:m.text}));
      const uc = img?[{type:"image",source:{type:"base64",media_type:"image/jpeg",data:img}},{type:"text",text:txt||"এটা কি?"}]:txt;
      const res = await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:900,system:buildSys(),messages:[...hist,{role:"user",content:uc}]})});
      const data = await res.json();
      setMsgs(p=>[...p,{role:"ai",text:data.content?.[0]?.text||"দুঃখিত, আবার চেষ্টা করুন।"}]);
    } catch {
      setMsgs(p=>[...p,{role:"ai",text:"সংযোগ সমস্যা। একটু পরে চেষ্টা করুন।"}]);
    }
    setChatLoad(false);
  };

  const handleImg = (e) => {const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>send(chatIn,r.result.split(",")[1]);r.readAsDataURL(f);e.target.value="";};

  // style helpers
  const root = {fontFamily:C.body,color:C.txt,display:"flex",flexDirection:"column" as const,flex:1};
  const hdr  = {background:"linear-gradient(180deg,rgba(4,10,24,.99),rgba(5,13,28,.97))",borderBottom:`1px solid ${C.bdr}`,padding:"12px 16px",display:"flex",alignItems:"center",gap:11,boxShadow:"0 8px 32px rgba(0,0,0,.7)",position:"relative",zIndex:20,flexShrink:0};
  const tabB = {display:"flex",background:"rgba(3,8,20,.98)",borderBottom:`1px solid ${C.bdr}`,overflowX:"auto",scrollbarWidth:"none",zIndex:10,flexShrink:0};
  const bod  = {flex:1,padding:"14px 13px",overflowY:"auto",zIndex:2};
  const crd  = {background:C.sur,border:`1px solid ${C.bdr}`,borderRadius:10,padding:13,marginBottom:10,position:"relative",overflow:"hidden",transition:"border-color .25s,box-shadow .25s"};
  const inp  = {background:"rgba(3,8,20,.9)",border:`1px solid rgba(0,160,255,.14)`,borderRadius:7,color:C.txt,padding:"10px 13px",fontSize:13,outline:"none",width:"100%",fontFamily:C.body,boxSizing:"border-box"};
  const fInp = {...inp,marginBottom:10};
  const bP   = {background:"linear-gradient(135deg,rgba(0,80,200,.9),rgba(60,0,160,.8))",color:"#fff",border:"1px solid rgba(0,160,255,.25)",borderRadius:7,padding:"11px 16px",fontSize:12,fontWeight:700,cursor:"pointer",letterSpacing:1,textTransform:"uppercase",transition:"all .2s",fontFamily:C.mono};
  const bS   = {background:"rgba(0,160,255,.06)",color:C.txtM,border:`1px solid rgba(0,160,255,.14)`,borderRadius:7,padding:"9px 14px",fontSize:12,cursor:"pointer",fontFamily:C.body,transition:"all .2s"};
  const bD   = {background:"rgba(200,30,30,.08)",color:"#f87171",border:"1px solid rgba(200,40,40,.2)",borderRadius:5,padding:"4px 10px",fontSize:10,cursor:"pointer",display:"flex",alignItems:"center",gap:4,fontFamily:C.mono};
  const ovl  = {position:"fixed",inset:0,background:"rgba(0,0,0,.9)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",padding:12,backdropFilter:"blur(8px)"};
  const mdl  = {background:"linear-gradient(160deg,rgba(4,12,30,.99),rgba(5,15,36,.98))",border:`1px solid rgba(0,170,255,.18)`,borderRadius:14,padding:18,width:"100%",maxWidth:430,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 0 60px rgba(0,0,0,.9)",position:"relative"};
  const fLb  = {display:"block",fontSize:10,color:C.txtD,marginBottom:5,fontWeight:700,letterSpacing:1,textTransform:"uppercase",fontFamily:C.mono};

  const Tag  = ({c,s={}}) => <div style={{fontSize:9,color:C.txtD,letterSpacing:3,textTransform:"uppercase",fontFamily:C.mono,marginBottom:8,...s}}>◈ {c}</div>;
  const Chip = ({icon,label,color}) => <div style={{display:"flex",alignItems:"center",gap:5,background:color+"15",border:`1px solid ${color}28`,borderRadius:5,padding:"3px 8px",flexShrink:0}}><I name={icon} size={12}/><span style={{fontSize:10,color,fontWeight:600,fontFamily:C.mono}}>{label}</span></div>;
  const TL   = ({color=C.acc}) => <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${color}35,transparent)`}}/>;
  const Stat = ({l,v,c}) => (
    <div className="u-card" style={{flex:1,...crd,marginBottom:0,textAlign:"center",padding:"12px 6px"}}>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,${c},transparent)`,opacity:.35}}/>
      <div style={{fontFamily:C.mono,fontSize:20,fontWeight:800,color:c,lineHeight:1.1}}>{v}</div>
      <div style={{fontSize:9,color:C.txtD,letterSpacing:1.5,textTransform:"uppercase",fontFamily:C.mono,marginTop:3}}>{l}</div>
    </div>
  );

  return (
    <DashboardLayout>
    <div style={root}>
      {toast && <div style={{position:"fixed",top:16,left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg,rgba(0,60,20,.97),rgba(0,80,30,.95))",color:"#86efac",border:"1px solid rgba(0,190,80,.3)",borderRadius:8,padding:"9px 20px",fontSize:12,fontWeight:700,zIndex:200,whiteSpace:"nowrap",boxShadow:"0 0 24px rgba(0,200,80,.15)",letterSpacing:1,fontFamily:C.mono,animation:"toast-in .25s ease"}}>{toast}</div>}

      <div style={hdr}>
        {onBack && <button onClick={onBack} style={{background:"rgba(0,160,255,.06)",border:`1px solid rgba(0,160,255,.16)`,borderRadius:7,cursor:"pointer",padding:"7px 10px",display:"flex",alignItems:"center"}}><I name="back" size={18}/></button>}
        <div style={{width:40,height:40,borderRadius:"50%",border:"2px solid rgba(0,200,255,.4)",background:"radial-gradient(circle,rgba(0,120,255,.2),rgba(0,0,0,.8))",display:"flex",alignItems:"center",justifyContent:"center",animation:"glow-ring 3s infinite",flexShrink:0}}>
          <I name="lightning" size={20}/>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontWeight:800,fontSize:14,color:C.acc,letterSpacing:2,textTransform:"uppercase",fontFamily:C.mono,textShadow:"0 0 12px rgba(0,200,255,.4)"}}>Workflow Automation</div>
          <div style={{fontSize:10,color:C.txtD,fontFamily:C.mono,marginTop:1}}>
            <span style={{display:"inline-block",width:6,height:6,borderRadius:"50%",background:C.grn,boxShadow:`0 0 6px ${C.grn}`,marginRight:5,animation:"pulse-dot 2s infinite",verticalAlign:"middle"}}/>
            {conn} CONNECTED · {actWF} ACTIVE · {runs} RUNS · ৳{rev.toLocaleString()} REVENUE
          </div>
        </div>
      </div>

      <div style={tabB}>
        {TABS.map(t=>(
          <button key={t.k} className="u-tab" onClick={()=>setTab(t.k)} style={{padding:"10px 13px",fontSize:10,fontWeight:700,cursor:"pointer",border:"none",background:"none",color:tab===t.k?C.acc:C.txtD,borderBottom:tab===t.k?`2px solid ${C.acc}`:"2px solid transparent",whiteSpace:"nowrap",letterSpacing:1,textTransform:"uppercase",transition:"all .2s",fontFamily:C.mono}}>
            {t.l}
          </button>
        ))}
      </div>

      {/* DASHBOARD */}
      {tab==="dashboard" && (
        <div style={bod}>
          <div style={{display:"flex",gap:8,marginBottom:10}}>
            <Stat l="Active WF" v={actWF} c={C.acc}/>
            <Stat l="Connected" v={conn}  c={C.grn}/>
            <Stat l="Orders"    v={orders.length} c="#f59e0b"/>
            <Stat l="Revenue"   v={"৳"+Math.round(rev/1000)+"k"} c="#a78bfa"/>
          </div>
          <div className="u-card" style={crd}>
            <TL/><Tag c="Revenue — এই সপ্তাহ"/>
            <ResponsiveContainer width="100%" height={130}>
              <LineChart data={SALES_DATA} margin={{top:5,right:5,left:-20,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,160,255,.06)"/>
                <XAxis dataKey="day" tick={{fill:C.txtD,fontSize:9,fontFamily:C.mono}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:C.txtD,fontSize:9,fontFamily:C.mono}} axisLine={false} tickLine={false}/>
                <Tooltip content={<TT/>}/>
                <Line type="monotone" dataKey="sales" stroke={C.acc} strokeWidth={2} dot={{fill:C.acc,r:3}} activeDot={{r:5}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="u-card" style={crd}>
            <TL/><Tag c="Active Flow"/>
            <div style={{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"}}>
              {[{icon:"facebook",l:"FB MSG",c:"#1877F2"},{icon:"chatbot",l:"AI REPLY",c:"#EC4899"},{icon:"bkash",l:"PAYMENT",c:"#E2136E"},{icon:"order",l:"ORDER",c:"#6366F1"},{icon:"sms",l:"SMS",c:"#7C3AED"}].map((n,i,arr)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:5}}><Chip icon={n.icon} label={n.l} color={n.c}/>{i<arr.length-1&&<span style={{color:C.acc,opacity:.4,fontSize:14}}>›</span>}</div>
              ))}
            </div>
          </div>
          <div className="u-card" style={crd}>
            <TL/><Tag c="Automation Rules"/>
            {[{icon:"facebook",l:"Facebook message → AI auto reply + lead save",c:"#1877F2"},{icon:"instagram",l:"Instagram DM → AI reply + lead save",c:"#E1306C"},{icon:"bkash",l:"bKash payment → confirm সব channel + invoice",c:"#E2136E"},{icon:"delivery",l:"Order shipped → Tracking SMS",c:"#0EA5E9"},{icon:"star",l:"Delivery done → Review request",c:"#F59E0B"}].map((it,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:9,padding:"7px 0",borderBottom:"1px solid rgba(0,160,255,.05)"}}>
                <div style={{width:28,height:28,borderRadius:7,background:it.c+"12",border:`1px solid ${it.c}22`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I name={it.icon} size={16}/></div>
                <span style={{fontSize:11,color:C.txtM,flex:1}}>{it.l}</span>
                <span style={bdg(C.grn)}>ON</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WORKFLOWS */}
      {tab==="workflows" && (
        <div style={bod}>
          <button className="u-btn" style={{...bP,width:"100%",marginBottom:12,display:"flex",alignItems:"center",justifyContent:"center",gap:7}} onClick={()=>{setShowBld(true);setBldStep(1);setNewWF({name:"",triggerId:null,actionIds:[]});}}>+ নতুন Workflow বানাও</button>
          {wfs.map(wf=>{
            const tr=gT(wf.triggerId); const acts=wf.actionIds.map(gA).filter(Boolean);
            return(
              <div key={wf.id} className="u-card" style={{...crd,borderLeft:`2px solid ${wf.active?C.acc:"#1e293b"}`}}>
                <TL color={wf.active?C.acc:"#1e293b"}/>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:9}}>
                  <div style={{flex:1,paddingRight:10}}>
                    <div style={{fontWeight:700,fontSize:13,color:C.txt,marginBottom:4}}>{wf.name}</div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
                      <span style={bdg(wf.active?C.grn:"#64748b")}>{wf.active?"● ACTIVE":"PAUSED"}</span>
                      <span style={{fontSize:10,color:C.txtD,fontFamily:C.mono}}>{wf.runs} runs · {wf.last}</span>
                    </div>
                  </div>
                  <div style={tog(wf.active)} onClick={()=>setWfs(p=>p.map(w=>w.id===wf.id?{...w,active:!w.active}:w))}><div style={dot(wf.active)}/></div>
                </div>
                <div style={{background:"rgba(0,0,0,.3)",borderRadius:7,padding:"8px 10px",marginBottom:9,display:"flex",gap:5,flexWrap:"wrap",alignItems:"center"}}>
                  {tr&&<Chip icon={tr.icon} label={tr.label.split(" ")[0]} color={tr.color}/>}
                  <span style={{color:C.acc,fontWeight:700,fontSize:13,opacity:.5}}>→</span>
                  {acts.slice(0,5).map(a=><Chip key={a.id} icon={a.icon} label={a.label.split(" ")[0]} color={a.color}/>)}
                  {acts.length>5&&<span style={{fontSize:10,color:C.txtD}}>+{acts.length-5}</span>}
                </div>
                <button style={bD} onClick={()=>{setWfs(p=>p.filter(w=>w.id!==wf.id));boom("Workflow মুছে ফেলা হয়েছে");}}><I name="trash" size={12}/> Delete</button>
              </div>
            );
          })}
        </div>
      )}

      {/* TEMPLATES */}
      {tab==="templates" && (
        <div style={bod}>
          <div className="u-card" style={{...crd,background:"linear-gradient(135deg,rgba(0,20,60,.6),rgba(0,15,45,.5))",borderColor:"rgba(0,120,255,.2)",marginBottom:14}}>
            <div style={{fontWeight:700,fontSize:13,color:C.acc,marginBottom:4}}>Smart Templates</div>
            <div style={{fontSize:11,color:C.txtD}}>Ready-made workflows — এক click-এ activate করো</div>
          </div>
          {TEMPLATES.map(t=>{
            const already=wfs.some(w=>w.name===t.name);
            return(
              <div key={t.id} className="u-card" style={{...crd,borderLeft:`2px solid ${t.color}`}}>
                <TL color={t.color}/>
                <div style={{display:"flex",gap:11,marginBottom:10}}>
                  <div style={{width:44,height:44,borderRadius:11,background:t.color+"18",border:`1px solid ${t.color}28`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I name={t.icon} size={26}/></div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:13,color:C.txt,marginBottom:3}}>{t.name}</div>
                    <div style={{fontSize:11,color:C.txtD,marginBottom:7}}>{t.desc}</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                      {t.actions.slice(0,5).map(aId=>{const a=gA(aId);return a?<Chip key={aId} icon={a.icon} label={a.label.split(" ")[0]} color={a.color}/>:null;})}
                      {t.actions.length>5&&<span style={{fontSize:10,color:C.txtD}}>+{t.actions.length-5}</span>}
                    </div>
                  </div>
                </div>
                <button className="u-btn" style={{...bP,width:"100%",background:already?"rgba(0,160,255,.07)":`linear-gradient(135deg,${t.color}cc,${t.color}88)`,color:already?C.txtD:"#fff",border:already?`1px solid rgba(0,160,255,.12)`:"none",opacity:already?.7:1}} onClick={()=>applyT(t)}>
                  {already?"✓ চালু আছে":"Activate Template"}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* AUTO FLOW */}
      {tab==="flow" && (
        <div style={bod}>
          {AUTO_FLOWS.map((fl,fi)=>(
            <div key={fi} className="u-card" style={{...crd,borderLeft:`2px solid ${fl.color}`}}>
              <TL color={fl.color}/>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:11}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:fl.color,boxShadow:`0 0 8px ${fl.color}`,animation:"pulse-dot 2s infinite"}}/>
                <span style={{fontWeight:700,fontSize:12,color:C.txt,textTransform:"uppercase",fontFamily:C.mono}}>{fl.title}</span>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:7}}>
                {fl.steps.map((step,si)=>(
                  <div key={si}>
                    {si>0&&<div style={{width:1,height:10,background:"rgba(0,160,255,.1)",marginLeft:14,marginBottom:7}}/>}
                    <div style={{display:"flex",alignItems:"center",gap:7,background:step.color+"0e",border:`1px solid ${step.color}25`,borderRadius:6,padding:"6px 11px"}}>
                      <I name={step.icon} size={14}/><span style={{fontSize:11,color:step.color,fontWeight:600}}>{step.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AI CHAT */}
      {tab==="chat" && (
        <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",zIndex:2}}>
          <div style={{background:"rgba(0,20,50,.5)",borderBottom:`1px solid ${C.bdr}`,padding:"7px 13px",fontSize:10,color:C.txtD,fontFamily:C.mono,flexShrink:0}}>
            ◈ AI SALES ASSISTANT — অর্ডার নেওয়া · payment confirm · product suggest · ছবি চেনা
          </div>
          <div style={{flex:1,overflowY:"auto",padding:12,display:"flex",flexDirection:"column",gap:10}}>
            {msgs.map((m,i)=>(
              <div key={i} style={{display:"flex",flexDirection:"column",alignItems:m.role==="user"?"flex-end":"flex-start",animation:"slide-up .3s ease"}}>
                {m.role==="ai"&&<div style={{fontSize:9,color:C.txtD,marginBottom:3,fontFamily:C.mono}}>◈ AI ASSISTANT</div>}
                <div style={m.role==="user"
                  ?{maxWidth:"84%",background:"linear-gradient(135deg,rgba(0,80,180,.28),rgba(80,0,180,.22))",border:"1px solid rgba(80,80,255,.25)",borderRadius:"13px 3px 13px 13px",padding:"10px 14px",fontSize:13,lineHeight:1.65,color:"#e2f4ff"}
                  :{maxWidth:"84%",background:C.sur,border:`1px solid ${C.bdr}`,borderRadius:"3px 13px 13px 13px",padding:"10px 14px",fontSize:13,lineHeight:1.65,color:C.txt}
                }>
                  {m.image&&<img src={"data:image/jpeg;base64,"+m.image} style={{maxWidth:"100%",borderRadius:6,marginBottom:6}} alt=""/>}
                  {m.text.split("\n").map((l,j)=><div key={j}>{l||<br/>}</div>)}
                </div>
              </div>
            ))}
            {chatLoad&&<div style={{display:"flex",flexDirection:"column",alignItems:"flex-start"}}><div style={{fontSize:9,color:C.txtD,marginBottom:3,fontFamily:C.mono}}>◈ AI ASSISTANT</div><div style={{background:C.sur,border:`1px solid ${C.bdr}`,borderRadius:"3px 13px 13px 13px",padding:"10px 14px",color:C.txtD,fontFamily:C.mono,fontSize:12}}>thinking…</div></div>}
            <div ref={mEnd}/>
          </div>
          <div style={{background:"rgba(3,7,18,.97)",borderTop:`1px solid ${C.bdr}`,padding:"10px 12px",flexShrink:0}}>
            <div style={{display:"flex",gap:6,marginBottom:8,overflowX:"auto",scrollbarWidth:"none"}}>
              {QUICK.map((q,i)=><button key={i} className="u-qbtn" style={{background:"rgba(0,160,255,.05)",color:C.txtD,border:`1px solid rgba(0,160,255,.12)`,borderRadius:4,padding:"4px 10px",fontSize:10,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,fontFamily:C.mono,transition:"all .2s"}} onClick={()=>setChatIn(q)}>{q}</button>)}
            </div>
            <div style={{display:"flex",gap:7}}>
              <button style={{background:"rgba(0,160,255,.06)",border:`1px solid rgba(0,160,255,.14)`,borderRadius:7,padding:"10px 12px",cursor:"pointer",display:"flex",alignItems:"center"}} onClick={()=>fRef.current.click()}><I name="camera" size={18}/></button>
              <input ref={fRef} type="file" accept="image/*" style={{display:"none"}} onChange={handleImg}/>
              <input style={{...inp,marginBottom:0,flex:1}} placeholder="message লিখুন বা ছবি দিন..." value={chatIn} onChange={e=>setChatIn(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&send(chatIn,null)}/>
              <button className="u-send" style={{...bP,padding:"10px 16px"}} onClick={()=>send(chatIn,null)} disabled={chatLoad}>{chatLoad?"···":"SEND"}</button>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS */}
      {tab==="products" && (
        <div style={bod}>
          <button className="u-btn" style={{...bP,width:"100%",marginBottom:8,display:"flex",alignItems:"center",justifyContent:"center",gap:7}} onClick={()=>setShowAddP(true)}>+ নতুন পণ্য যোগ করুন</button>
          <div style={{fontSize:10,color:C.txtD,marginBottom:12,fontFamily:C.mono}}>◈ AI এই পণ্যগুলো জানে — customer জিজ্ঞেস করলে বলবে</div>
          {prods.map(p=>(
            <div key={p.id} className="u-card" style={{...crd,display:"flex",gap:12}}>
              <TL/>
              <div style={{width:48,height:48,borderRadius:10,background:"radial-gradient(circle,rgba(0,100,200,.18),rgba(0,0,0,.7))",border:`1px solid rgba(0,160,255,.14)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I name="product" size={26}/></div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontWeight:700,fontSize:13,color:C.txt}}>{p.name}</span>
                  <span style={{fontFamily:C.mono,fontSize:15,fontWeight:800,color:C.acc}}>৳{p.price.toLocaleString()}</span>
                </div>
                <div style={{...bdg("rgba(0,200,255,.8)"),marginBottom:6}}>{p.code}</div>
                <div style={{fontSize:11,color:C.txtD,marginBottom:7}}>{p.desc}</div>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                  <span style={bdg(p.stock>10?C.grn:C.red)}>{p.stock>10?"✓":"!"} STOCK: {p.stock}</span>
                  {p.sizes&&<span style={bdg(C.acc)}>SIZE: {p.sizes}</span>}
                  {p.colors&&<span style={bdg("#a78bfa")}>COLOR: {p.colors}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ORDERS */}
      {tab==="orders" && (
        <div style={bod}>
          <button className="u-btn" style={{...bP,width:"100%",marginBottom:8,display:"flex",alignItems:"center",justifyContent:"center",gap:7}} onClick={()=>setShowAddO(true)}>+ নতুন অর্ডার যোগ করুন</button>
          <div style={{display:"flex",gap:8,marginBottom:12}}>
            <Stat l="মোট" v={orders.length} c={C.acc}/>
            <Stat l="Pending" v={orders.filter(o=>o.status==="pending").length} c="#f87171"/>
            <Stat l="Revenue" v={"৳"+rev.toLocaleString()} c={C.grn}/>
          </div>
          {orders.map(o=>(
            <div key={o.id} className="u-ord" style={{...crd,padding:"10px 13px",transition:"all .2s"}}>
              <TL color={ST_COLOR[o.status]}/>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                <div><span style={{fontFamily:C.mono,fontSize:11,color:C.acc,fontWeight:700,marginRight:8}}>{o.id}</span><span style={{fontSize:13,fontWeight:700,color:C.txt}}>{o.customer}</span></div>
                <span style={bdg(ST_COLOR[o.status])}>{ST_BN[o.status]}</span>
              </div>
              <div style={{fontSize:11,color:C.txtD,marginBottom:6}}>{o.product} × {o.qty} — <span style={{color:"#f59e0b",fontWeight:700}}>৳{o.amount.toLocaleString()}</span></div>
              <div style={{display:"flex",gap:6,alignItems:"center"}}>
                <I name={o.channel} size={14}/><span style={{fontSize:10,color:C.txtD,fontFamily:C.mono}}>{o.date}</span>
                <span style={{flex:1}}/>
                {o.status!=="delivered"&&(
                  <button style={{...bS,padding:"4px 10px",fontSize:10}} onClick={()=>{setOrders(p=>p.map(x=>x.id===o.id?{...x,status:{pending:"processing",processing:"shipped",shipped:"delivered"}[x.status]||x.status}:x));boom("Status update হয়েছে!");}}>
                    পরের ধাপ →
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CRM */}
      {tab==="crm" && (
        <div style={bod}>
          <div className="u-card" style={{...crd,background:"linear-gradient(135deg,rgba(80,0,160,.12),rgba(40,0,80,.1))",borderColor:"rgba(120,60,255,.2)",marginBottom:12}}>
            <Tag c="Lead Management"/><div style={{fontSize:11,color:C.txtD}}>সব channel-এর lead এক জায়গায় — follow up করো, convert করো</div>
          </div>
          <div style={{display:"flex",gap:6,marginBottom:12}}>
            {["all","hot","warm","cold"].map(f=>(
              <button key={f} className="u-sel" style={{...bS,padding:"5px 12px",fontSize:10,letterSpacing:1,textTransform:"uppercase",fontFamily:C.mono,border:lfil===f?`1px solid ${f==="all"?C.acc:LC[f]||C.acc}30`:`1px solid rgba(0,160,255,.1)`,color:lfil===f?(f==="all"?C.acc:LC[f]||C.acc):C.txtD,background:lfil===f?"rgba(0,160,255,.06)":"transparent",flexShrink:0}} onClick={()=>setLfil(f)}>
                {f==="all"?"সব":f.toUpperCase()}
              </button>
            ))}
          </div>
          {fLeads.map(lead=>(
            <div key={lead.id} className="u-crm" style={{...crd,padding:"10px 13px",transition:"all .2s"}}>
              <TL color={LC[lead.status]}/>
              <div style={{display:"flex",gap:10}}>
                <div style={{width:38,height:38,borderRadius:"50%",background:`linear-gradient(135deg,${LC[lead.status]}22,${LC[lead.status]}08)`,border:`1px solid ${LC[lead.status]}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I name="lead" size={20}/></div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                    <span style={{fontWeight:700,fontSize:13,color:C.txt}}>{lead.name}</span>
                    <span style={bdg(LC[lead.status])}>{lead.status.toUpperCase()}</span>
                  </div>
                  <div style={{fontSize:10,color:C.txtD,fontFamily:C.mono,marginBottom:4}}>{lead.phone} · {lead.source} · {lead.date}</div>
                  <div style={{fontSize:11,color:C.txtM,marginBottom:7}}>{lead.note}</div>
                  <div style={{display:"flex",gap:6}}>
                    <button style={{...bS,padding:"4px 10px",fontSize:10,display:"flex",alignItems:"center",gap:4}} onClick={()=>boom("WhatsApp খুলছে...")}><I name="whatsapp" size={12}/> WA</button>
                    <button style={{...bS,padding:"4px 10px",fontSize:10,display:"flex",alignItems:"center",gap:4}} onClick={()=>boom("Call করছে...")}><I name="phone" size={12}/> Call</button>
                    {lead.status!=="hot"&&<button style={{...bS,padding:"4px 10px",fontSize:10,color:"#f87171",border:"1px solid rgba(248,113,113,.2)"}} onClick={()=>{setLeads(p=>p.map(l=>l.id===lead.id?{...l,status:{cold:"warm",warm:"hot"}[l.status]||l.status}:l));boom("Lead upgrade হয়েছে!");}}>↑ Upgrade</button>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ANALYTICS */}
      {tab==="analytics" && (
        <div style={bod}>
          <div style={{display:"flex",gap:8,marginBottom:10}}>
            <Stat l="এই সপ্তাহ" v={"৳"+SALES_DATA.reduce((s,d)=>s+d.sales,0).toLocaleString()} c={C.acc}/>
            <Stat l="Orders"    v={SALES_DATA.reduce((s,d)=>s+d.orders,0)} c="#f59e0b"/>
            <Stat l="Avg/Order" v={"৳"+Math.round(SALES_DATA.reduce((s,d)=>s+d.sales,0)/SALES_DATA.reduce((s,d)=>s+d.orders,0)).toLocaleString()} c="#a78bfa"/>
          </div>
          <div className="u-card" style={crd}>
            <TL/><Tag c="Sales — এই সপ্তাহ (৳)"/>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={SALES_DATA} margin={{top:5,right:5,left:-20,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,160,255,.06)"/>
                <XAxis dataKey="day" tick={{fill:C.txtD,fontSize:9,fontFamily:C.mono}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:C.txtD,fontSize:9,fontFamily:C.mono}} axisLine={false} tickLine={false}/>
                <Tooltip content={<TT/>}/>
                <Bar dataKey="sales" fill={C.acc} fillOpacity={.7} radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="u-card" style={crd}>
            <TL/><Tag c="Channel Breakdown"/>
            {CH_DATA.map((ch,i)=>(
              <div key={i} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:12,color:C.txtM}}>{ch.ch}</span>
                  <span style={{fontSize:11,fontFamily:C.mono,color:C.acc,fontWeight:700}}>{ch.v}%</span>
                </div>
                <div style={{height:5,borderRadius:3,background:"rgba(0,160,255,.06)",overflow:"hidden"}}>
                  <div style={{height:"100%",width:ch.v+"%",background:`linear-gradient(90deg,${C.accD},${C.acc})`,borderRadius:3}}/>
                </div>
              </div>
            ))}
          </div>
          <div className="u-card" style={crd}>
            <TL/><Tag c="Orders per Day"/>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={SALES_DATA} margin={{top:5,right:5,left:-20,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,160,255,.06)"/>
                <XAxis dataKey="day" tick={{fill:C.txtD,fontSize:9,fontFamily:C.mono}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:C.txtD,fontSize:9,fontFamily:C.mono}} axisLine={false} tickLine={false}/>
                <Tooltip content={<TT/>}/>
                <Line type="monotone" dataKey="orders" stroke="#a78bfa" strokeWidth={2} dot={{fill:"#a78bfa",r:3}} activeDot={{r:5}}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* PLATFORMS */}
      {tab==="platforms" && (
        <div style={bod}>
          <div className="u-card" style={{...crd,background:"linear-gradient(135deg,rgba(0,20,60,.5),rgba(0,12,40,.4))",borderColor:"rgba(0,120,200,.2)",marginBottom:14}}>
            <Tag c="API Key Guide"/>
            <div style={{fontSize:11,color:C.txtD,lineHeight:1.9,fontFamily:C.mono}}>Facebook/Instagram → Meta Developer<br/>WhatsApp → Meta Business<br/>bKash/Nagad → Merchant account<br/><span style={{color:C.acc}}>⚡ Connect করলে সব automatically কাজ করবে!</span></div>
          </div>
          {cats.map(cat=>(
            <div key={cat} style={{marginBottom:18}}>
              <Tag c={cat}/>
              {PLATFORMS.filter(p=>p.cat===cat).map(pl=>{
                const st=plats[pl.id];
                return(
                  <div key={pl.id} className="u-row" style={{background:C.sur,border:`1px solid ${C.bdr}`,borderRadius:9,padding:"10px 12px",display:"flex",alignItems:"center",gap:11,marginBottom:8,transition:"all .2s"}}>
                    <div style={{width:44,height:44,borderRadius:10,background:pl.color+"14",border:`1px solid ${pl.color}25`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,padding:6}}><I name={pl.icon} size={28}/></div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:700,fontSize:13,color:C.txt,marginBottom:2}}>{pl.name}</div>
                      <div style={{fontSize:10,color:C.txtD,fontFamily:C.mono}}>{pl.desc}</div>
                      {st.connected&&<span style={{...bdg(C.grn),marginTop:4}}>● CONNECTED</span>}
                    </div>
                    <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:7}}>
                      {st.connected?(
                        <><div style={tog(st.enabled)} onClick={()=>setPlats(p=>({...p,[pl.id]:{...p[pl.id],enabled:!p[pl.id].enabled}}))}><div style={dot(st.enabled)}/></div>
                        <button style={bD} onClick={()=>{setPlats(p=>({...p,[pl.id]:{...p[pl.id],connected:false,creds:{}}}));boom("Disconnected");}}><I name="trash" size={11}/> Off</button></>
                      ):(
                        <button style={{background:"linear-gradient(135deg,rgba(0,60,160,.7),rgba(0,80,200,.6))",color:"#93c5fd",border:"1px solid rgba(0,120,255,.25)",borderRadius:7,padding:"8px 14px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:C.mono,letterSpacing:1}} onClick={()=>{setConModal(pl);setCreds({});}}>CONNECT</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* LOGS */}
      {tab==="logs" && (
        <div style={bod}>
          <Tag c="System Activity Log" s={{marginBottom:12}}/>
          {INIT_LOGS.map(lg=>(
            <div key={lg.id} className="u-card" style={{...crd,display:"flex",alignItems:"center",gap:10,padding:"10px 12px"}}>
              <div style={{width:32,height:32,borderRadius:8,background:lg.status==="success"?"rgba(0,160,70,.1)":"rgba(160,30,30,.1)",border:`1px solid ${lg.status==="success"?"rgba(0,200,80,.2)":"rgba(200,40,40,.2)"}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><I name={lg.status==="success"?"check":"error"} size={18}/></div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:700,fontSize:12,color:C.txt,marginBottom:2}}>{lg.event}</div>
                <div style={{fontSize:10,color:C.txtD,fontFamily:C.mono}}>{lg.action}</div>
              </div>
              <div style={{fontSize:10,color:C.txtD,flexShrink:0,fontFamily:C.mono}}>{lg.time}</div>
            </div>
          ))}
        </div>
      )}

      {/* WORKFLOW BUILDER */}
      {showBld&&(
        <div style={ovl} onClick={e=>e.target===e.currentTarget&&setShowBld(false)}>
          <div style={mdl}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${C.acc}45,transparent)`}}/>
            <div style={{display:"flex",gap:5,marginBottom:18}}>
              {[1,2,3].map(n=><div key={n} style={{flex:1,height:3,borderRadius:2,background:bldStep>=n?`linear-gradient(90deg,${C.accD},${C.acc})`:"rgba(0,160,255,.08)",transition:"background .3s"}}/>)}
            </div>
            {bldStep===1&&(
              <div style={{animation:"slide-up .25s ease"}}>
                <div style={{fontSize:9,color:C.txtD,letterSpacing:3,fontFamily:C.mono,marginBottom:8}}>◈ STEP 1 OF 3</div>
                <div style={{fontWeight:800,fontSize:15,color:C.txt,marginBottom:12}}>Workflow-এর নাম দাও</div>
                <label style={fLb}>নাম</label>
                <input style={fInp} placeholder="যেমন: bKash → WhatsApp Confirm" value={newWF.name} onChange={e=>setNewWF(p=>({...p,name:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&newWF.name&&setBldStep(2)}/>
                <button className="u-btn" style={{...bP,width:"100%",opacity:newWF.name?1:.5}} onClick={()=>newWF.name&&setBldStep(2)}>পরের ধাপ →</button>
              </div>
            )}
            {bldStep===2&&(
              <div style={{animation:"slide-up .25s ease"}}>
                <div style={{fontSize:9,color:C.txtD,letterSpacing:3,fontFamily:C.mono,marginBottom:8}}>◈ STEP 2 OF 3</div>
                <div style={{fontWeight:800,fontSize:15,color:C.txt,marginBottom:12}}>Trigger select করো</div>
                <div style={{display:"flex",flexDirection:"column",gap:6,maxHeight:300,overflowY:"auto",marginBottom:14}}>
                  {TRIGGERS.map(t=>{const sel=newWF.triggerId===t.id;return(
                    <button key={t.id} className="u-sel" onClick={()=>setNewWF(p=>({...p,triggerId:t.id}))} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 13px",borderRadius:8,border:`2px solid ${sel?t.color:"rgba(0,160,255,.1)"}`,background:sel?t.color+"14":"rgba(0,0,0,.3)",cursor:"pointer",textAlign:"left",transition:"all .18s"}}>
                      <I name={t.icon} size={18}/><span style={{fontSize:12,color:sel?t.color:C.txtM,fontWeight:sel?700:400,flex:1}}>{t.label}</span>{sel&&<I name="check" size={16}/>}
                    </button>
                  );})}
                </div>
                <div style={{display:"flex",gap:8}}><button style={bS} onClick={()=>setBldStep(1)}>← Back</button><button className="u-btn" style={{...bP,flex:1,opacity:newWF.triggerId?1:.5}} onClick={()=>newWF.triggerId&&setBldStep(3)}>পরের ধাপ →</button></div>
              </div>
            )}
            {bldStep===3&&(
              <div style={{animation:"slide-up .25s ease"}}>
                <div style={{fontSize:9,color:C.txtD,letterSpacing:3,fontFamily:C.mono,marginBottom:8}}>◈ STEP 3 OF 3</div>
                <div style={{fontWeight:800,fontSize:15,color:C.txt,marginBottom:12}}>কী কী হবে?</div>
                <div style={{display:"flex",flexDirection:"column",gap:6,maxHeight:280,overflowY:"auto",marginBottom:14}}>
                  {ACTIONS.map(a=>{const sel=newWF.actionIds.includes(a.id);return(
                    <button key={a.id} className="u-sel" onClick={()=>toggleA(a.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 13px",borderRadius:8,border:`2px solid ${sel?a.color:"rgba(0,160,255,.1)"}`,background:sel?a.color+"14":"rgba(0,0,0,.3)",cursor:"pointer",textAlign:"left",transition:"all .18s"}}>
                      <I name={a.icon} size={18}/><span style={{fontSize:12,color:sel?a.color:C.txtM,fontWeight:sel?700:400,flex:1}}>{a.label}</span>{sel&&<I name="check" size={16}/>}
                    </button>
                  );})}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button style={bS} onClick={()=>setBldStep(2)}>← Back</button>
                  <button className="u-btn" style={{...bP,flex:1,background:newWF.actionIds.length?"linear-gradient(135deg,rgba(0,100,30,.9),rgba(0,140,50,.8))":"rgba(0,160,255,.07)",border:newWF.actionIds.length?"1px solid rgba(0,200,80,.3)":"1px solid rgba(0,160,255,.1)",opacity:newWF.actionIds.length?1:.5}} onClick={saveWF} disabled={!newWF.actionIds.length}>
                    <I name="check" size={14}/> Save
                  </button>
                </div>
              </div>
            )}
            <button style={{width:"100%",marginTop:10,background:"none",border:"none",color:C.txtD,cursor:"pointer",fontSize:12,fontFamily:C.body}} onClick={()=>setShowBld(false)}>বাতিল</button>
          </div>
        </div>
      )}

      {/* ADD ORDER MODAL */}
      {showAddO&&(
        <div style={ovl} onClick={e=>e.target===e.currentTarget&&setShowAddO(false)}>
          <div style={mdl}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:"linear-gradient(90deg,transparent,#6366F135,transparent)"}}/>
            <div style={{fontWeight:800,fontSize:15,color:C.txt,marginBottom:14}}>নতুন অর্ডার</div>
            {[{l:"Customer নাম *",k:"customer",ph:"রফিক আহমেদ"},{l:"ফোন নম্বর",k:"phone",ph:"01711-000000"},{l:"পণ্যের নাম *",k:"product",ph:"Blue T-Shirt"},{l:"পরিমাণ",k:"qty",ph:"1",t:"number"},{l:"মোট টাকা (৳)",k:"amount",ph:"850",t:"number"}].map(f=>(
              <div key={f.k}><label style={fLb}>{f.l}</label><input style={fInp} placeholder={f.ph} type={f.t||"text"} value={newO[f.k]} onChange={e=>setNewO(p=>({...p,[f.k]:e.target.value}))}/></div>
            ))}
            <label style={fLb}>Channel</label>
            <select value={newO.channel} onChange={e=>setNewO(p=>({...p,channel:e.target.value}))} style={{...fInp,appearance:"none",cursor:"pointer"}}>
              {["facebook","instagram","whatsapp","telegram"].map(c=><option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
            </select>
            <div style={{display:"flex",gap:8}}><button style={{...bS,flex:1}} onClick={()=>setShowAddO(false)}>বাতিল</button><button className="u-btn" style={{...bP,flex:2}} onClick={addOrder}>যোগ করুন</button></div>
          </div>
        </div>
      )}

      {/* ADD PRODUCT MODAL */}
      {showAddP&&(
        <div style={ovl} onClick={e=>e.target===e.currentTarget&&setShowAddP(false)}>
          <div style={mdl}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${C.acc}40,transparent)`}}/>
            <div style={{fontWeight:800,fontSize:15,color:C.txt,marginBottom:6}}>নতুন পণ্য যোগ করুন</div>
            <div style={{background:"rgba(0,160,255,.06)",border:`1px solid rgba(0,160,255,.14)`,borderRadius:7,padding:"8px 13px",marginBottom:14}}>
              <div style={{fontSize:9,color:C.txtD,fontFamily:C.mono}}>AUTO CODE</div>
              <div style={{fontSize:20,fontWeight:800,color:C.acc,fontFamily:C.mono,letterSpacing:2}}>{genPID(prods.length+1)}</div>
            </div>
            {[{l:"পণ্যের নাম *",k:"name",ph:"Blue T-Shirt"},{l:"দাম (৳) *",k:"price",ph:"850",t:"number"},{l:"Stock",k:"stock",ph:"50",t:"number"},{l:"বিবরণ",k:"desc",ph:"পণ্যের details..."},{l:"সাইজ (comma দিয়ে)",k:"sizes",ph:"S, M, L, XL"},{l:"রঙ (comma দিয়ে)",k:"colors",ph:"লাল, নীল, সবুজ"}].map(f=>(
              <div key={f.k}><label style={fLb}>{f.l}</label><input style={fInp} placeholder={f.ph} type={f.t||"text"} value={newP[f.k]} onChange={e=>setNewP(p=>({...p,[f.k]:e.target.value}))}/></div>
            ))}
            <div style={{display:"flex",gap:8}}><button style={{...bS,flex:1}} onClick={()=>setShowAddP(false)}>বাতিল</button><button className="u-btn" style={{...bP,flex:2}} onClick={addProd}>যোগ করুন</button></div>
          </div>
        </div>
      )}

      {/* CONNECT MODAL */}
      {conModal&&(
        <div style={ovl} onClick={e=>e.target===e.currentTarget&&setConModal(null)}>
          <div style={mdl}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${conModal.color}40,transparent)`}}/>
            <div style={{display:"flex",alignItems:"center",gap:13,marginBottom:18}}>
              <div style={{width:50,height:50,borderRadius:12,background:conModal.color+"16",border:`1px solid ${conModal.color}28`,display:"flex",alignItems:"center",justifyContent:"center",padding:7}}><I name={conModal.icon} size={32}/></div>
              <div><div style={{fontWeight:800,fontSize:15,color:C.txt}}>{conModal.name}</div><div style={{fontSize:10,color:C.txtD,fontFamily:C.mono}}>API key পরে বসালেও হবে</div></div>
            </div>
            {conModal.fields.map(f=>(
              <div key={f.key} style={{marginBottom:12}}>
                <label style={fLb}>{f.label}</label>
                <input style={fInp} placeholder={f.ph} type={f.key.toLowerCase().includes("password")||f.key.toLowerCase().includes("secret")||f.key.toLowerCase().includes("key")?"password":"text"} value={creds[f.key]||""} onChange={e=>setCreds(p=>({...p,[f.key]:e.target.value}))}/>
              </div>
            ))}
            <div style={{display:"flex",gap:8}}>
              <button style={{...bS,flex:1}} onClick={()=>setConModal(null)}>বাতিল</button>
              <button className="u-btn" style={{...bP,flex:2}} onClick={()=>{setPlats(p=>({...p,[conModal.id]:{...p[conModal.id],connected:true,creds}}));boom("✓ "+conModal.name+" connected!");setConModal(null);}}>Connect করুন</button>
            </div>
          </div>
        </div>
      )}
    </div>
    </DashboardLayout>
  );
}

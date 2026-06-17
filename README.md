# Velqo AI 2.0

AI-powered marketing automation platform for Bangladeshi e-commerce businesses.

WhatsApp, Facebook, Instagram, AI Chatbot, Banner Design, Orders, AI Auditor — সব এক জায়গায়।

---

## 🚀 নতুন Replit এ Setup করার পদ্ধতি

### Step 1 — Replit এ Project Upload করুন

1. [replit.com](https://replit.com) এ নতুন account এ login করুন
2. **Create Repl** → **Upload folder** বা **Import from zip** select করুন
3. `velqo-ai-2.0.zip` file upload করুন
4. Language: **Node.js** select করুন

---

### Step 2 — PostgreSQL Database তৈরি করুন

Replit এ built-in PostgreSQL পাওয়া যায়:

1. Left sidebar → **Database** icon click করুন
2. **Create a database** → PostgreSQL select করুন
3. তৈরি হলে `DATABASE_URL` automatically set হয়ে যাবে

অথবা বাইরের database ব্যবহার করতে পারেন (Supabase, Neon, Railway):
- Database তৈরি করুন → connection string copy করুন

---

### Step 3 — Environment Variables সেট করুন

Replit এ **Secrets** tab এ যান (🔒 icon):

| Key | Value |
|-----|-------|
| `DATABASE_URL` | আপনার PostgreSQL connection string |
| `SESSION_SECRET` | যেকোনো random string (কমপক্ষে 32 character) |
| `WEBHOOK_VERIFY_TOKEN` | `velqo_secret_2024` (বা আপনার পছন্দের string) |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `587` |
| `SMTP_USER` | আপনার Gmail address |
| `SMTP_PASS` | Gmail App Password ([তৈরি করুন এখানে](https://myaccount.google.com/apppasswords)) |
| `SMTP_FROM` | `Velqo AI <your@gmail.com>` |

> **Note:** `.env.example` ফাইলে সব variable names দেওয়া আছে।

---

### Step 4 — Dependencies Install করুন

Replit Shell এ:

```bash
pnpm install
```

---

### Step 5 — Database Tables তৈরি করুন

```bash
pnpm --filter @workspace/db run push
```

এই command টি সব database tables তৈরি করবে।

---

### Step 6 — Application চালু করুন

**Backend API** (port 8080):
```bash
PORT=8080 pnpm --filter @workspace/api-server run dev
```

**Frontend** (port 5000):
```bash
PORT=5000 BASE_PATH=/ pnpm --filter @workspace/web-app run dev
```

অথবা Replit Workflows configure করুন:
- Workflow 1: `PORT=8080 pnpm --filter @workspace/api-server run dev`
- Workflow 2: `PORT=5000 BASE_PATH=/ pnpm --filter @workspace/web-app run dev`

---

## 📱 WhatsApp Connect করুন

1. Dashboard → **WhatsApp** → **Connect WhatsApp**
2. QR code আসবে
3. WhatsApp mobile app খুলুন → **Settings** → **Linked Devices** → **Link a Device**
4. QR scan করুন → connected!

---

## 📘 Facebook & Instagram Connect করুন

1. [manychat.com](https://manychat.com) এ account তৈরি করুন
2. **Settings** → **Account** → **API** → token copy করুন
3. Velqo Dashboard → Facebook/Instagram → API key input এ paste করুন

**Webhook URLs** (ManyChat বা Meta Console এ দিন):
```
Facebook:  https://your-replit-domain.replit.app/api/facebook/webhook
Instagram: https://your-replit-domain.replit.app/api/instagram/webhook
Verify Token: velqo_secret_2024
```

---

## 🗂️ Project Structure

```
velqo-ai-2.0/
├── artifacts/
│   ├── api-server/          # Express 5 backend
│   │   └── src/
│   │       ├── lib/         # WhatsApp (Baileys), Facebook, Instagram services
│   │       └── routes/      # API routes
│   └── web-app/             # React + Vite frontend
│       └── src/
│           ├── pages/       # Dashboard pages
│           └── components/  # Shared components
├── lib/
│   ├── db/                  # Drizzle ORM + PostgreSQL schema
│   └── api-spec/            # OpenAPI spec
└── .env.example             # Environment variables template
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite + Wouter + Framer Motion |
| Styling | Tailwind CSS v4 (dark purple/neon theme) |
| Backend | Express 5 + Node.js 24 |
| Database | PostgreSQL + Drizzle ORM |
| WhatsApp | Baileys (multi-device) |
| Facebook/Instagram | ManyChat API |
| Language | TypeScript 5.9 |
| Package Manager | pnpm workspaces |

---

## ✅ Features

- 💬 **WhatsApp Automation** — QR login, auto-reply by keyword, message logs
- 📘 **Facebook Automation** — ManyChat integration, comment/inbox auto-reply
- 📸 **Instagram Automation** — DM auto-reply, story reply, comment reply
- 🤖 **Auto Reply Rules** — সব platform এর keyword rules একই জায়গা থেকে manage করুন
- ⚙️ **Settings** — Webhook URLs, ManyChat setup guide
- 🛒 **Orders Dashboard** — e-commerce order tracking
- 🎨 **Banner Designer** — AI-powered banner creation
- 📊 **AI Digital Auditor** — business performance analysis
- 🗣️ **AI Chatbot** — customer service automation

---

## 📞 Support

কোনো সমস্যা হলে Settings → Contact Us এ যান।

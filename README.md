# ⚔ Nexus COD Recovery — COD Account Recovery Helper

A modern, responsive web app that guides Call of Duty: Mobile players through **official, legal account recovery methods** only.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
npm install
npm start
```

Open **http://localhost:3000** in your browser.

For development with auto-reload:
```bash
npm run dev
```

---

## 📁 Project Structure

```
nexus-cod-recovery/
├── index.html      # Frontend HTML
├── style.css       # Dark gaming theme styles
├── app.js          # Client-side logic & recovery data
├── server.js       # Express backend (serves static files + REST API)
├── package.json
└── README.md
```

---

## 🔌 API Endpoints

### `GET /api/health`
Health check.

### `POST /api/guide`
Generate a recovery guide for a given platform.

**Body:**
```json
{
  "platform": "activision | facebook | google | apple",
  "username": "optional display name"
}
```

**Response:**
```json
{
  "disclaimer": "...",
  "platform": "activision",
  "username": null,
  "title": "Activision Account Recovery",
  "steps": [...],
  "officialLinks": [...]
}
```

### `GET /api/security-tips`
Returns general account security tips.

---

## 🛡 Disclaimer

> This tool **does not** access, store, or transmit any user account data.
> It only provides publicly available, official recovery guidance.
> It is **not affiliated** with Activision, TiMi Studio Group, or Call of Duty.

---

## 🎨 Tech Stack

| Layer     | Technology           |
|-----------|----------------------|
| Frontend  | HTML, CSS, Vanilla JS |
| Backend   | Node.js + Express     |
| Fonts     | Rajdhani, Exo 2 (Google Fonts) |
| Theme     | Custom dark gaming UI |

---

## 📦 Deploy

Deployable to any Node.js host (Railway, Render, Vercel, etc.).

Set `PORT` environment variable if needed (defaults to 3000).

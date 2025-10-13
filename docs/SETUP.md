## Valo AI Bot System - Local Setup

### Prerequisites
- Node.js 18+
- A WhatsApp Cloud API app with a phone number ID and access token
- A Telegram bot token (from @BotFather)
- A Firebase project with Firestore and service account

### Repository Structure
- `backend`: Express + TypeScript server with Telegram bot, WhatsApp integration, Firestore
- `frontend`: React + Vite dashboard
- `docs`: Documentation

### Environment Variables
Copy `.env.example` to `.env` and fill values. Backend reads from process env; frontend reads `VITE_*` vars.

Key vars:
- `TELEGRAM_BOT_TOKEN` — Telegram bot
- `ADMIN_USER_IDS` — CSV of Telegram user IDs allowed to manage
- `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_API_VERSION`
- `FIREBASE_SERVICE_ACCOUNT_BASE64` or the explicit trio `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`
- `VITE_API_BASE` — Frontend API base (default `http://localhost:4000/api`)

### Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Run in Development
Open two terminals.

```bash
# Terminal 1 - backend
cd backend
npm run dev
```

```bash
# Terminal 2 - frontend
cd frontend
npm run dev
```

- Backend default port: 4000
- Frontend default port: 5173

### WhatsApp Webhook
Expose your backend locally (e.g., using `ngrok`) and configure the WhatsApp webhook to point to:
- `GET/POST https://<public-url>/webhooks/whatsapp`
- Verify token must match `WHATSAPP_VERIFY_TOKEN`

### API Endpoints
- `GET    /api/health`
- `GET    /api/numbers`
- `POST   /api/numbers` body: `{ phone, name? }`
- `DELETE /api/numbers/:phone`
- `GET    /api/broadcasts`
- `POST   /api/broadcasts` body: `{ content }`

### Telegram Bot Commands
- `/add <phone> [name]`
- `/remove <phone>`
- `/list`
- `/broadcast <text>`

If `ADMIN_USER_IDS` is empty, all users are allowed (development convenience).

### Build for Production
```bash
# Backend
cd backend
npm run build

# Frontend
cd ../frontend
npm run build
```

### Deployment Notes
- Secure environment variables (never commit secrets)
- Use HTTPS for production
- Ensure Firestore security rules restrict access as needed (server-only in this architecture)
- Set proper CORS origins

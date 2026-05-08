# Setup Instructions

## Prerequisites
- Node.js >= 18
- MongoDB Community Edition (running locally)
- Git, a modern browser, optional: Burp Suite / OWASP ZAP

## 1. Clone & install
```bash
unzip websec-lab.zip
cd websec-lab
```

## 2. Backend
```bash
cd backend
cp .env.example .env
# edit .env: set a strong JWT_SECRET
npm install
npm run seed   # creates demo users + sample reports
npm start      # API on http://localhost:5000
```

## 3. Frontend
```bash
cd ../frontend
npm install
npm start      # UI on http://localhost:5173
```

## 4. Verify
- Visit `http://localhost:5173`.
- Toggle API mode to **VULNERABLE** in the top-right.
- Log in with `admin@lab.local` / `admin123`.
- Open `docs/VULNERABILITIES.md` and walk through each exploit.

## Reset DB
```bash
cd backend && npm run seed
```

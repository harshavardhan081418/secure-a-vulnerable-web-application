
# Web Application Security Testing & Vulnerability Mitigation Lab

> **EDUCATIONAL USE ONLY.** This project intentionally contains exploitable
> vulnerabilities. Run it **only** on an isolated machine / VM, never on the
> public internet, and only test systems you own or are explicitly
> authorized to test.

A full-stack MERN lab demonstrating the OWASP Top 10 — with both a
**vulnerable** and a **secure** implementation side by side, ready for
hands-on testing with **Burp Suite** and **OWASP ZAP**.

## Tech Stack

| Layer       | Technology                                   |
| ----------- | -------------------------------------------- |
| Frontend    | React 18 + Vite + React Router               |
| Backend     | Node.js + Express.js                         |
| Database    | MongoDB (Mongoose)                           |
| Auth        | JWT + bcrypt                                 |
| Security    | Helmet, CORS, express-rate-limit, validator  |
| Testing     | Burp Suite, OWASP ZAP compatible             |

## Project Structure

```
project-root/
├── frontend/          # React app (dashboards, login, admin, reports)
├── backend/           # Express API (vulnerable + secure routes)
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   └── config/
├── database/          # Schema docs + seed script
├── docs/              # Vulnerability + mitigation explanations
├── reports/           # Sample vulnerability reports (Markdown)
├── screenshots/       # Place exploit screenshots here
├── testing/           # Burp / ZAP testing guide + payloads
└── README.md
```

## Quick Start

### 1. Prerequisites
- Node.js >= 18
- MongoDB running locally on `mongodb://127.0.0.1:27017`
- (Optional) Burp Suite Community / OWASP ZAP

### 2. Install
```bash
# Backend
cd backend
npm install
cp .env.example .env       # edit secrets
npm run seed               # creates demo users
npm start                  # http://localhost:5000

# Frontend (new terminal)
cd frontend
npm install
npm start                  # http://localhost:5173
```

### 3. Demo Accounts (created by seed)
| Role  | Email              | Password    |
| ----- | ------------------ | ----------- |
| admin | admin@lab.local    | admin123    |
| user  | alice@lab.local    | password1   |
| user  | bob@lab.local      | password1   |

## Vulnerable vs Secure

The backend exposes **two parallel API trees**:

- `/api/vuln/*` — intentionally insecure (OWASP Top 10 demos)
- `/api/secure/*` — hardened with mitigations applied

Toggle the frontend "Mode" switch (top-right) to point at either tree.

## Vulnerabilities Demonstrated

| # | Vulnerability                  | Vulnerable Route                          | Secure Route                  |
|---|--------------------------------|-------------------------------------------|-------------------------------|
| 1 | NoSQL Injection                | `POST /api/vuln/login`                    | `POST /api/secure/login`      |
| 2 | Reflected / Stored XSS         | `POST /api/vuln/comments`                 | `POST /api/secure/comments`   |
| 3 | Broken Authentication          | weak JWT, no expiry on `/api/vuln/login`  | `/api/secure/login`           |
| 4 | Security Misconfiguration      | no Helmet, verbose errors, `*` CORS       | Helmet + strict CORS          |
| 5 | IDOR                           | `GET /api/vuln/users/:id`                 | `/api/secure/users/:id`       |
| 6 | Broken Access Control          | `GET /api/vuln/admin/users` (no auth)     | `/api/secure/admin/users`     |
| 7 | Sensitive Data Exposure        | `/api/vuln/users` returns hashes + tokens | redacted                      |
| 8 | Weak Password Policy           | `/api/vuln/register` accepts `1`          | zxcvbn-style strength check   |

See `docs/VULNERABILITIES.md` and `docs/MITIGATIONS.md` for full write-ups.

## Testing with Burp Suite / OWASP ZAP

See `testing/TESTING_GUIDE.md` for step-by-step exploitation walkthroughs
and ready-to-paste payloads.

## Modules

- User Registration / Login
- User Dashboard
- Admin Dashboard (user management, role assignment)
- Profile Management
- Session Handling (JWT)
- Security Logs Page (login attempts, suspicious activity)
- Vulnerability Reports Page (CRUD on findings)
- Incident Response (alerts, evidence logs)
- Security Dashboard with charts (vuln type / severity / status)

## License

MIT — for educational purposes only. The authors accept no liability for
misuse.

# secure-a-vulnerable-web-application
>>>>>>> 0941b42db66d05b7ed60ffe254e18950668a68ac

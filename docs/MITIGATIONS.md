# Mitigations Applied (`/api/secure/*`)

| # | Vulnerability        | Mitigation in `routes/secure.js`                                         |
|---|----------------------|---------------------------------------------------------------------------|
| 1 | NoSQL Injection      | `express-validator` enforces `isEmail()` + string `password`. Query uses string-typed values only. |
| 2 | Stored / Reflected XSS | `xss()` sanitization on input. Output rendered by React (text), or `validator.escape()` for HTML contexts. |
| 3 | Broken Authentication| Strong `JWT_SECRET` from env, `expiresIn`, bcrypt with cost 12, rate-limit on `/login`. |
| 4 | Misconfiguration     | `helmet()` with CSP, strict `cors()` allowlist, sanitized error handler.  |
| 5 | IDOR                 | `requireAuth` + ownership check `req.user.id === req.params.id` (or admin). Sensitive fields stripped. |
| 6 | Broken Access Control| `requireAuth` + `requireRole('admin')` on `/admin/*`.                     |
| 7 | Sensitive Data       | `.select('-password -ssn')` projection; login returns DTO only.           |
| 8 | Weak Password        | min 8 chars + upper/lower/digit; role forced to `'user'`.                 |

## Defence-in-Depth Checklist

- [x] HTTPS / Secure cookies (`httpOnly`, `secure`, `sameSite=strict`)
- [x] CSRF: SameSite=strict + token-based auth (no implicit cookie auth on writes)
- [x] Logging via `SecurityLog` for every auth event
- [x] Rate limiting on auth
- [x] Input validation at the boundary
- [x] Output encoding at render time
- [x] Principle of least privilege (RBAC)
- [x] Dependency hygiene (`npm audit` regularly)

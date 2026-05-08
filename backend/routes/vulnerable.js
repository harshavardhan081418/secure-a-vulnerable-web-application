/**
 * /api/vuln/* — INTENTIONALLY VULNERABLE ROUTES
 *
 * Each handler is annotated with the OWASP category it demonstrates,
 * how to exploit it, and a pointer to the secure equivalent.
 *
 * DO NOT COPY THIS CODE INTO PRODUCTION.
 */
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Comment = require('../models/Comment');
const { logEvent } = require('../utils/logger');

const router = express.Router();

/* --------------------------------------------------------------------- *
 * 1. NoSQL Injection + Broken Auth + Sensitive Data Exposure
 *    Exploit:
 *      POST /api/vuln/login
 *      { "email": {"$ne": null}, "password": {"$ne": null} }
 *    -> matches the first user, returns JWT signed with hard-coded secret.
 *    Mitigation: validate types, use parameterised query (see secure.js).
 * --------------------------------------------------------------------- */
router.post('/login', async (req, res) => {
  const { email, password } = req.body; // ❌ no type checks
  // ❌ Object passed straight to Mongo -> NoSQL injection
  const user = await User.findOne({ email, password });
  if (!user) {
    await logEvent('login_failed', req, { email: String(email) });
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  // ❌ Hard-coded weak secret, no expiry
  const token = jwt.sign({ id: user._id, role: user.role }, 'secret123');
  await logEvent('login_success', req, { email: user.email });
  res.json({ token, user }); // ❌ leaks password hash, ssn, role
});

/* --------------------------------------------------------------------- *
 * 2. Weak Password Policy + Mass Assignment
 *    Exploit: POST {"email":"x@x","password":"1","role":"admin"}
 * --------------------------------------------------------------------- */
router.post('/register', async (req, res) => {
  // ❌ role from body -> privilege escalation
  // ❌ password stored in plaintext
  // ❌ no length / complexity check
  const user = await User.create(req.body);
  res.json(user);
});

/* --------------------------------------------------------------------- *
 * 3. Stored XSS — comment body is saved & rendered raw.
 *    Exploit body: <img src=x onerror=alert(document.cookie)>
 * --------------------------------------------------------------------- */
router.post('/comments', async (req, res) => {
  const c = await Comment.create({
    author: req.body.author || 'anon',
    body:   req.body.body            // ❌ no sanitization
  });
  res.json(c);
});
router.get('/comments', async (_req, res) => {
  res.json(await Comment.find().sort('-createdAt'));
});

/* --------------------------------------------------------------------- *
 * 4. IDOR — any user id can be fetched, no ownership check.
 *    Exploit: GET /api/vuln/users/<otherUserId>
 * --------------------------------------------------------------------- */
router.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id); // ❌ no auth, no ownership
  res.json(user);                                  // ❌ leaks hash + ssn
});

/* --------------------------------------------------------------------- *
 * 5. Broken Access Control — admin endpoint with no auth.
 *    Exploit: GET /api/vuln/admin/users
 * --------------------------------------------------------------------- */
router.get('/admin/users', async (_req, res) => {
  const users = await User.find({});               // ❌ exposed admin route
  res.json(users);
});

router.delete('/admin/users/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);     // ❌ unauthenticated delete
  res.json({ ok: true });
});

/* --------------------------------------------------------------------- *
 * 6. Reflected XSS via search echo
 *    Exploit: GET /api/vuln/search?q=<script>alert(1)</script>
 * --------------------------------------------------------------------- */
router.get('/search', (req, res) => {
  res.set('Content-Type', 'text/html');
  res.send(`<h1>Results for ${req.query.q}</h1>`); // ❌ unencoded reflection
});

module.exports = router;

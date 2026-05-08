/**
 * Hardening middleware applied ONLY to the /api/secure tree.
 * The /api/vuln tree is intentionally left unprotected so learners can
 * compare attack surface side-by-side.
 */
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

function applySecurityMiddleware(app) {
  // Helmet — sets a strong baseline of HTTP security headers (CSP, HSTS,
  // X-Frame-Options, X-Content-Type-Options, Referrer-Policy, etc.)
  app.use('/api/secure', helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc:  ["'self'"],
        styleSrc:   ["'self'", "'unsafe-inline'"],
        imgSrc:     ["'self'", 'data:'],
        objectSrc:  ["'none'"],
        frameAncestors: ["'none'"]
      }
    },
    crossOriginResourcePolicy: { policy: 'same-site' }
  }));

  // Strict CORS — explicit origin allowlist.
  app.use('/api/secure', cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // Rate limit auth endpoints to slow down credential stuffing / brute force.
  app.use('/api/secure/login', rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many attempts. Try again later.' }
  }));

  // Permissive CORS for vuln demo (so learners don't fight CORS during exploits).
  app.use('/api/vuln', cors({ origin: '*' }));
}

module.exports = { applySecurityMiddleware };

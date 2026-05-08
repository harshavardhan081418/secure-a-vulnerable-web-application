/**
 * WebSec Lab — Express entry point.
 *
 * Mounts BOTH the intentionally vulnerable router (/api/vuln) and the
 * hardened router (/api/secure) so learners can compare them side by side.
 *
 * SECURITY NOTE: This server is for local educational use only. Do NOT
 * deploy publicly.
 */
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/db');
const vulnRoutes = require('./routes/vulnerable');
const secureRoutes = require('./routes/secure');
const sharedRoutes = require('./routes/shared');
const { applySecurityMiddleware } = require('./middleware/security');

const app = express();

// ---- Global parsers ----------------------------------------------------
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// ---- Hardening (applied only to /api/secure) ---------------------------
applySecurityMiddleware(app);

// ---- Routes ------------------------------------------------------------
app.use('/api/vuln', vulnRoutes);     // OWASP Top 10 demos (INSECURE)
app.use('/api/secure', secureRoutes); // Hardened equivalents
app.use('/api', sharedRoutes);        // Logs, reports, incidents

app.get('/', (_req, res) => res.json({
  name: 'WebSec Lab API',
  endpoints: ['/api/vuln/*', '/api/secure/*', '/api/logs', '/api/reports', '/api/incidents'],
  warning: 'Educational use only.'
}));

// ---- Error handler -----------------------------------------------------
app.use((err, _req, res, _next) => {
  console.error(err);
  // VULN demo leaks stack — secure router uses its own sanitized handler.
  res.status(err.status || 500).json({
    error: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`WebSec Lab API on http://localhost:${PORT}`));
});

/**
 * /api/secure/* — HARDENED EQUIVALENTS
 *
 * Demonstrates the fix for each vulnerability in routes/vulnerable.js.
 */
const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const validator = require('validator');
const xss     = require('xss');
const { body, param, validationResult } = require('express-validator');

const User = require('../models/User');
const Comment = require('../models/Comment');
const { requireAuth, requireRole } = require('../middleware/auth');
const { logEvent } = require('../utils/logger');

const router = express.Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

/* 1. Login — validated input, bcrypt compare, signed JWT with expiry. */
router.post('/login',
  body('email').isEmail().normalizeEmail(),
  body('password').isString().isLength({ min: 8, max: 128 }),
  handleValidation,
  async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }); // ✅ string-typed query
    if (!user || !(await bcrypt.compare(password, user.password))) {
      await logEvent('login_failed', req, { email });
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );
    // ✅ HttpOnly + Secure + SameSite cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 1000
    });
    await logEvent('login_success', req, { email });
    // ✅ Redacted user object
    res.json({ token, user: { id: user._id, email: user.email, username: user.username, role: user.role } });
  }
);

/* 2. Registration — strong password, role forced to 'user'. */
router.post('/register',
  body('email').isEmail().normalizeEmail(),
  body('username').isString().trim().isLength({ min: 2, max: 50 }).escape(),
  body('password').isString().isLength({ min: 8, max: 128 })
    .matches(/[A-Z]/).withMessage('Need uppercase')
    .matches(/[a-z]/).withMessage('Need lowercase')
    .matches(/\d/).withMessage('Need digit'),
  handleValidation,
  async (req, res) => {
    const { email, username, password } = req.body;
    if (await User.findOne({ email })) return res.status(409).json({ error: 'Email taken' });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({
      email, username, password: hash, role: 'user' // ✅ never trust client role
    });
    res.status(201).json({ id: user._id, email: user.email, username: user.username });
  }
);

/* 3. Comments — sanitized HTML stored, output is also encoded by React. */
router.post('/comments',
  requireAuth,
  body('body').isString().isLength({ min: 1, max: 1000 }),
  handleValidation,
  async (req, res) => {
    const clean = xss(req.body.body); // ✅ strip dangerous HTML
    const c = await Comment.create({ author: req.user.email, body: clean });
    res.json(c);
  }
);
router.get('/comments', async (_req, res) => {
  res.json(await Comment.find().sort('-createdAt'));
});

/* 4. IDOR fix — only owner or admin can read; sensitive fields stripped. */
router.get('/users/:id',
  requireAuth,
  param('id').isMongoId(),
  handleValidation,
  async (req, res) => {
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const u = await User.findById(req.params.id).select('-password -ssn');
    if (!u) return res.status(404).json({ error: 'Not found' });
    res.json(u);
  }
);

/* 5. Admin routes — JWT + role gate. */
router.get('/admin/users', requireAuth, requireRole('admin'), async (_req, res) => {
  res.json(await User.find().select('-password -ssn'));
});
router.delete('/admin/users/:id',
  requireAuth, requireRole('admin'),
  param('id').isMongoId(), handleValidation,
  async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  }
);

/* 6. Search — output encoded; returns JSON, not raw HTML. */
router.get('/search', (req, res) => {
  const q = validator.escape(String(req.query.q || ''));
  res.json({ query: q, results: [] });
});

router.post('/logout', (_req, res) => {
  res.clearCookie('token');
  res.json({ ok: true });
});

module.exports = router;

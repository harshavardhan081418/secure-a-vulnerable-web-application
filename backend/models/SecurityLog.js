const mongoose = require('mongoose');

/** Append-only log of auth events + suspicious activity. */
const logSchema = new mongoose.Schema({
  type:      { type: String, required: true },   // login_success | login_failed | suspicious | xss_attempt
  email:     { type: String, default: '' },
  ip:        { type: String, default: '' },
  userAgent: { type: String, default: '' },
  details:   { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SecurityLog', logSchema);

const SecurityLog = require('../models/SecurityLog');

async function logEvent(type, req, extra = {}) {
  try {
    await SecurityLog.create({
      type,
      email: extra.email || '',
      ip: req.ip || req.headers['x-forwarded-for'] || '',
      userAgent: req.headers['user-agent'] || '',
      details: extra.details || ''
    });
  } catch (e) {
    console.error('logEvent failed', e);
  }
}

module.exports = { logEvent };

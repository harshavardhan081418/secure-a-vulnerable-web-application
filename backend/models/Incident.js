const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  category:    { type: String, default: 'suspicious_login' },
  severity:    { type: String, enum: ['low','medium','high','critical'], default: 'medium' },
  status:      { type: String, enum: ['open','investigating','closed'], default: 'open' },
  evidence:    { type: [String], default: [] }, // freeform evidence lines
  description: { type: String, default: '' },
  createdAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('Incident', incidentSchema);

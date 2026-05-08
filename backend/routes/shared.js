/**
 * Shared API: security logs, vulnerability reports, incidents.
 * These power the dashboards in the React frontend.
 */
const express = require('express');
const SecurityLog = require('../models/SecurityLog');
const VulnerabilityReport = require('../models/VulnerabilityReport');
const Incident = require('../models/Incident');
const { requireAuth, requireRole } = require('../middleware/auth');

const router = express.Router();

/* --- Security Logs --- */
router.get('/logs', requireAuth, requireRole('admin'), async (_req, res) => {
  res.json(await SecurityLog.find().sort('-createdAt').limit(500));
});

/* --- Vulnerability Reports --- */
router.get('/reports', async (_req, res) => {
  res.json(await VulnerabilityReport.find().sort('-createdAt'));
});
router.post('/reports', requireAuth, async (req, res) => {
  const r = await VulnerabilityReport.create({ ...req.body, reporter: req.user.email });
  res.status(201).json(r);
});
router.put('/reports/:id', requireAuth, requireRole('admin'), async (req, res) => {
  const r = await VulnerabilityReport.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(r);
});

/* --- Incidents --- */
router.get('/incidents', requireAuth, requireRole('admin'), async (_req, res) => {
  res.json(await Incident.find().sort('-createdAt'));
});
router.post('/incidents', requireAuth, requireRole('admin'), async (req, res) => {
  res.status(201).json(await Incident.create(req.body));
});
router.put('/incidents/:id', requireAuth, requireRole('admin'), async (req, res) => {
  res.json(await Incident.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

module.exports = router;

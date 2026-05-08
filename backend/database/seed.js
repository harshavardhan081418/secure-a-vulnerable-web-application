/**
 * Seed demo data: 1 admin + 2 users + sample reports + incidents.
 * Run: npm run seed
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const VulnerabilityReport = require('../models/VulnerabilityReport');
const Incident = require('../models/Incident');
const Comment = require('../models/Comment');
const SecurityLog = require('../models/SecurityLog');

(async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany({}), VulnerabilityReport.deleteMany({}),
    Incident.deleteMany({}), Comment.deleteMany({}), SecurityLog.deleteMany({})
  ]);

  const hash = (p) => bcrypt.hashSync(p, 12);
  await User.insertMany([
    { email: 'admin@lab.local', username: 'admin', password: hash('admin123'), role: 'admin', ssn: '000-00-0000' },
    { email: 'alice@lab.local', username: 'alice', password: hash('password1'), role: 'user', ssn: '111-11-1111', bio: 'Hi I am Alice.' },
    { email: 'bob@lab.local',   username: 'bob',   password: hash('password1'), role: 'user', ssn: '222-22-2222', bio: 'Hi I am Bob.' }
  ]);

  await VulnerabilityReport.insertMany([
    { title: 'NoSQL Injection in /login', type: 'Injection', severity: 'critical', exploited: true, mitigated: true,
      description: 'Object operators accepted in query.', mitigation: 'Validated string types + parameterised query.' },
    { title: 'Stored XSS in comments',    type: 'XSS',       severity: 'high',     exploited: true, mitigated: true,
      description: 'Raw HTML rendered.', mitigation: 'xss() sanitization + React text rendering.' },
    { title: 'IDOR on /users/:id',        type: 'IDOR',      severity: 'high',     exploited: true, mitigated: true,
      description: 'Any id readable.',   mitigation: 'Owner/role check + field projection.' },
    { title: 'Exposed admin routes',      type: 'Access Control', severity: 'critical', exploited: true, mitigated: true,
      description: '/admin/* unauth.',  mitigation: 'requireAuth + requireRole(admin).' },
    { title: 'Weak password policy',      type: 'Auth',      severity: 'medium',   exploited: true, mitigated: true,
      description: 'Accepted "1".',      mitigation: 'min 8 chars + complexity.' },
    { title: 'Sensitive data exposure',   type: 'Data Exposure', severity: 'high', exploited: true, mitigated: true,
      description: 'Hash + SSN returned.', mitigation: '.select("-password -ssn") projection.' }
  ]);

  await Incident.insertMany([
    { title: '5 failed logins for admin@lab.local', category: 'suspicious_login', severity: 'high', status: 'investigating',
      evidence: ['ip=10.0.0.5', 'user-agent=curl/8'], description: 'Possible brute force.' },
    { title: 'XSS payload submitted to /comments', category: 'xss_attempt', severity: 'medium', status: 'open',
      evidence: ['payload=<img src=x onerror=alert(1)>'], description: 'Stored XSS attempt blocked by secure route.' }
  ]);

  console.log('Seed complete.');
  await mongoose.disconnect();
})();

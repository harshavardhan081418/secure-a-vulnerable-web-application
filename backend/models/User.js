const mongoose = require('mongoose');

/**
 * User schema.
 * - `password` stores a bcrypt hash in the secure flow.
 * - `role` is checked by RBAC middleware on /api/secure/admin/*.
 */
const userSchema = new mongoose.Schema({
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  username: { type: String, required: true, trim: true },
  password: { type: String, required: true },        // bcrypt hash
  role:     { type: String, enum: ['user', 'admin'], default: 'user' },
  bio:      { type: String, default: '' },           // user-controlled, XSS surface
  ssn:      { type: String, default: '' },           // "sensitive" demo field
  createdAt:{ type: Date,   default: Date.now }
});

module.exports = mongoose.model('User', userSchema);

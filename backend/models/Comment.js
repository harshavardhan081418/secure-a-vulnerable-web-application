const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  author:  { type: String, required: true },
  body:    { type: String, required: true }, // raw HTML in vuln flow (Stored XSS)
  createdAt:{ type: Date, default: Date.now }
});

module.exports = mongoose.model('Comment', commentSchema);

const mongoose = require('mongoose');

const BuildSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  character: String,
  weapon: String,
  tome: String,
  stats: Object,
  description: String,
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Build', BuildSchema);

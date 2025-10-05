const mongoose = require('mongoose');

const VoteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  build: { type: mongoose.Schema.Types.ObjectId, ref: 'Build' },
  value: { type: Number, enum: [1, -1], default: 1 }
});

module.exports = mongoose.model('Vote', VoteSchema);

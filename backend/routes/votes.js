const express = require('express');
const router = express.Router();
const Build = require('../models/Build');
const Vote = require('../models/Vote');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Like / upvote
router.post('/:buildId', authMiddleware, async (req, res) => {
  const { buildId } = req.params;
  const userId = req.user.id;

  try {
    let vote = await Vote.findOne({ user: userId, build: buildId });
    if (vote) {
      // toggle
      vote.value = vote.value === 1 ? -1 : 1;
      await vote.save();
    } else {
      vote = new Vote({ user: userId, build: buildId, value: 1 });
      await vote.save();
    }

    // Update Build like count
    const likes = await Vote.aggregate([
      { $match: { build: vote.build, value: 1 } },
      { $count: 'count' }
    ]);
    await Build.findByIdAndUpdate(buildId, { likes: likes[0]?.count || 0 });

    res.json({ likes: likes[0]?.count || 0 });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

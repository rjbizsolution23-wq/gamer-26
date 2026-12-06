const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Resource = require('../models/Resource');

router.get('/', async (req, res) => {
  const minigames = await Resource.find({ type: 'minigame' });
  res.json(minigames);
});

router.post('/', auth, async (req, res) => {
  const { title, content } = req.body; // Content is the game code
  const minigame = new Resource({ title, content, type: 'minigame', userId: req.user.id });
  await minigame.save();
  res.json(minigame);
});

module.exports = router;

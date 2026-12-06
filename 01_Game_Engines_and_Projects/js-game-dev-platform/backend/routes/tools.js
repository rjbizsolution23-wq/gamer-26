const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Resource = require('../models/Resource');

router.get('/', async (req, res) => {
  const tools = await Resource.find({ type: 'tool' });
  res.json(tools);
});

router.post('/', auth, async (req, res) => {
  const { title, content } = req.body; // Content could be tool configuration
  const tool = new Resource({ title, content, type: 'tool', userId: req.user.id });
  await tool.save();
  res.json(tool);
});

module.exports = router;

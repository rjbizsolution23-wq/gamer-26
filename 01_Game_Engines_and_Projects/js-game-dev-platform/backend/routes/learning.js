const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Resource = require('../models/Resource');

router.get('/', async (req, res) => {
  const resources = await Resource.find({ type: 'learning' });
  res.json(resources);
});

router.post('/', auth, async (req, res) => {
  const { title, content } = req.body;
  const resource = new Resource({ title, content, type: 'learning', userId: req.user.id });
  await resource.save();
  res.json(resource);
});

module.exports = router;

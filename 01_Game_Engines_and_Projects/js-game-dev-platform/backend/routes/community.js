const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Resource = require('../models/Resource');

router.get('/', async (req, res) => {
  const posts = await Resource.find({ type: 'community' });
  res.json(posts);
});

router.post('/', auth, async (req, res) => {
  const { title, content } = req.body;
  const post = new Resource({ title, content, type: 'community', userId: req.user.id });
  await post.save();
  res.json(post);
});

module.exports = router;

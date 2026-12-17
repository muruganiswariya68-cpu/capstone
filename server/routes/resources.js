const express = require('express');
const mongoose = require('mongoose');
const Resource = require('../models/Resource');
const auth = require('../middleware/auth');

const router = express.Router();

const FIELDS = ['title', 'category', 'description', 'contactNumber', 'websiteLink'];

// only allow known fields; dateAdded is always set by the server
const pick = (body) =>
  FIELDS.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/resources?search=&category=   (public)
router.get('/', async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};
    if (category) filter.category = String(category);
    if (search && String(search).trim()) {
      filter.title = { $regex: escapeRegex(String(search).trim()), $options: 'i' };
    }
    const resources = await Resource.find(filter).sort({ category: 1, title: 1 });
    res.json(resources);
  } catch (err) {
    next(err);
  }
});

// GET /api/resources/:id   (public)
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  } catch (err) {
    next(err);
  }
});

// POST /api/resources   (admin)
router.post('/', auth, async (req, res, next) => {
  try {
    const resource = await Resource.create(pick(req.body));
    res.status(201).json(resource);
  } catch (err) {
    next(err);
  }
});

// PUT /api/resources/:id   (admin)
router.put('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    const resource = await Resource.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,
      runValidators: true,
    });
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json(resource);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/resources/:id   (admin)
router.delete('/:id', auth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Resource not found' });
    }
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    res.json({ message: 'Resource deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

const express = require('express');
const Listing = require('../models/Listing');
const { protect, requireHost } = require('../middleware/auth');
const router = express.Router();

// GET /api/listings?city=&minPrice=&maxPrice=&guests=&category=
router.get('/', async (req, res) => {
  try {
    const { city, minPrice, maxPrice, guests, category } = req.query;
    const filter = {};
    if (city) filter['location.city'] = { $regex: city, $options: 'i' };
    if (category && category !== 'All') filter.category = category;
    if (guests) filter.maxGuests = { $gte: Number(guests) };
    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerNight.$lte = Number(maxPrice);
    }
    const listings = await Listing.find(filter).populate('host', 'name email').sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/host/mine', protect, requireHost, async (req, res) => {
  try {
    const listings = await Listing.find({ host: req.user.id });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('host', 'name email');
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    res.json(listing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, requireHost, async (req, res) => {
  try {
    const listing = await Listing.create({ ...req.body, host: req.user.id });
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', protect, requireHost, async (req, res) => {
  try {
    const listing = await Listing.findOneAndUpdate(
      { _id: req.params.id, host: req.user.id },
      req.body,
      { new: true }
    );
    if (!listing) return res.status(404).json({ message: 'Listing not found or unauthorized' });
    res.json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', protect, requireHost, async (req, res) => {
  try {
    const listing = await Listing.findOneAndDelete({ _id: req.params.id, host: req.user.id });
    if (!listing) return res.status(404).json({ message: 'Listing not found or unauthorized' });
    res.json({ message: 'Listing removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

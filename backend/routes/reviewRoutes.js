const express = require('express');
const mongoose = require('mongoose');
const Review = require('../models/Review');
const Listing = require('../models/Listing');
const Booking = require('../models/Booking');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/listing/:listingId', async (req, res) => {
  try {
    const reviews = await Review.find({ listing: req.params.listingId })
      .populate('guest', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Post review & recalculate average rating on Listing
router.post('/', protect, async (req, res) => {
  try {
    const { listingId, rating, comment } = req.body;

    // Verify guest had a stay at this listing
    const stay = await Booking.findOne({
      listing: listingId,
      guest: req.user.id,
      status: 'confirmed'
    });
    if (!stay) {
      return res.status(403).json({ message: 'You can only review listings you have booked' });
    }

    const review = await Review.create({
      listing: listingId,
      guest: req.user.id,
      rating: Number(rating),
      comment
    });

    // Aggregate average rating
    const stats = await Review.aggregate([
      { $match: { listing: new mongoose.Types.ObjectId(listingId) } },
      { $group: { _id: '$listing', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);

    if (stats.length > 0) {
      await Listing.findByIdAndUpdate(listingId, {
        averageRating: Math.round(stats[0].avgRating * 10) / 10,
        reviewCount: stats[0].count
      });
    }

    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

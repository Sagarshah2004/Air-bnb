const express = require('express');
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Listing = require('../models/Listing');
const { protect } = require('../middleware/auth');
const router = express.Router();

// Get booked date ranges for a listing
router.get('/listing/:listingId', async (req, res) => {
  try {
    const bookings = await Booking.find({
      listing: req.params.listingId,
      status: 'confirmed'
    }).select('checkIn checkOut');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get current user's trips
router.get('/my-trips', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ guest: req.user.id })
      .populate('listing', 'title location pricePerNight images')
      .sort({ checkIn: 1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create booking with overlap validation & transactional write
router.post('/', protect, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { listingId, checkIn, checkOut, guestsCount } = req.body;
    const start = new Date(checkIn);
    const end = new Date(checkOut);

    if (start >= end) {
      throw new Error('Check-out date must be after check-in date');
    }

    const listing = await Listing.findById(listingId).session(session);
    if (!listing) throw new Error('Listing not found');
    if (guestsCount > listing.maxGuests) throw new Error('Exceeds maximum guest capacity');

    // Overlap check: existing.checkIn < requested.checkOut AND existing.checkOut > requested.checkIn
    const overlapping = await Booking.findOne({
      listing: listingId,
      status: 'confirmed',
      checkIn: { $lt: end },
      checkOut: { $gt: start }
    }).session(session);

    if (overlapping) {
      await session.abortTransaction();
      session.endSession();
      return res.status(409).json({ message: 'Selected dates overlap with an existing booking' });
    }

    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * listing.pricePerNight;

    const [booking] = await Booking.create([{
      listing: listingId,
      guest: req.user.id,
      checkIn: start,
      checkOut: end,
      guestsCount,
      totalPrice
    }], { session });

    await session.commitTransaction();
    session.endSession();
    res.status(201).json(booking);
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

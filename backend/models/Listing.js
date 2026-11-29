const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: {
    city: { type: String, required: true },
    country: { type: String, required: true },
    lat: { type: Number, default: 28.6139 },
    lng: { type: Number, default: 77.2090 }
  },
  pricePerNight: { type: Number, required: true },
  maxGuests: { type: Number, required: true },
  category: { type: String, default: 'Stays' },
  images: [{ type: String }],
  averageRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Listing', listingSchema);

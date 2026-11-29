require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Listing = require('./models/Listing');

const sampleListings = [
  {
    title: 'Modern Luxury Villa in Sector 9',
    description: 'Spacious 3BHK stay near Sukhna Lake and Rock Garden with private garden.',
    location: { city: 'Chandigarh', country: 'India', lat: 30.7333, lng: 76.7794 },
    pricePerNight: 4500,
    maxGuests: 6,
    category: 'City',
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80']
  },
  {
    title: 'Pinewood Mountain Cabin',
    description: 'Cozy wooden cabin surrounded by cedar forests and Himalayan views.',
    location: { city: 'Manali', country: 'India', lat: 32.2432, lng: 77.1892 },
    pricePerNight: 3200,
    maxGuests: 4,
    category: 'Cabins',
    images: ['https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80']
  },
  {
    title: 'Sunset Beachfront Bungalow',
    description: 'Steps away from Baga Beach with ocean-view deck and pool access.',
    location: { city: 'Goa', country: 'India', lat: 15.5553, lng: 73.7517 },
    pricePerNight: 6500,
    maxGuests: 5,
    category: 'Beachfront',
    images: ['https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80']
  },
  {
    title: 'Sarabha Nagar Courtyard Residence',
    description: 'Quiet modern home in central Ludhiana with fast Wi-Fi and patio seating.',
    location: { city: 'Ludhiana', country: 'India', lat: 30.9010, lng: 75.8573 },
    pricePerNight: 2800,
    maxGuests: 5,
    category: 'City',
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80']
  },
  {
    title: 'Heritage Haveli Suite near Golden Temple',
    description: 'Traditional Punjabi woodwork and peaceful terrace in Amritsar.',
    location: { city: 'Amritsar', country: 'India', lat: 31.6340, lng: 74.8723 },
    pricePerNight: 3400,
    maxGuests: 4,
    category: 'City',
    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80']
  },
  {
    title: 'Cedar Ridge Hill Cottage',
    description: 'Elevated hillside cottage in Shimla overlooking pine valleys and mist.',
    location: { city: 'Shimla', country: 'India', lat: 31.1048, lng: 77.1734 },
    pricePerNight: 3800,
    maxGuests: 4,
    category: 'Cabins',
    images: ['https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80']
  },
  {
    title: 'Pink City Sandstone Villa',
    description: 'Courtyard stay in Jaipur with arched verandas and Rajasthani decor.',
    location: { city: 'Jaipur', country: 'India', lat: 26.9124, lng: 75.7873 },
    pricePerNight: 3600,
    maxGuests: 6,
    category: 'City',
    images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80']
  },
  {
    title: 'Lakefront Retreat in Udaipur',
    description: 'Serene getaway in Rajasthan with rooftop dining and lake views.',
    location: { city: 'Udaipur', country: 'India', lat: 24.5854, lng: 73.7125 },
    pricePerNight: 4900,
    maxGuests: 4,
    category: 'City',
    images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80']
  },
  {
    title: 'Bandra Sea-Breeze Loft',
    description: 'Bright urban apartment in Mumbai close to coastal promenades and cafes.',
    location: { city: 'Mumbai', country: 'India', lat: 19.0596, lng: 72.8295 },
    pricePerNight: 5500,
    maxGuests: 3,
    category: 'Beachfront',
    images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80']
  },
  {
    title: 'Koregaon Park Garden Studio',
    description: 'Lush green studio apartment in Pune ideal for workations and weekend stays.',
    location: { city: 'Pune', country: 'India', lat: 18.5362, lng: 73.8940 },
    pricePerNight: 2900,
    maxGuests: 2,
    category: 'City',
    images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80']
  },
  {
    title: 'Indiranagar Treehouse Loft',
    description: 'Airy wooden loft tucked among trees in Bengaluru with work desk.',
    location: { city: 'Bengaluru', country: 'India', lat: 12.9784, lng: 77.6408 },
    pricePerNight: 4100,
    maxGuests: 3,
    category: 'Cabins',
    images: ['https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80']
  },
  {
    title: 'Fort Kochi Coastal Villa',
    description: 'Breezy Kerala villa near the coast with shaded veranda and garden.',
    location: { city: 'Kochi', country: 'India', lat: 9.9658, lng: 76.2421 },
    pricePerNight: 3700,
    maxGuests: 5,
    category: 'Beachfront',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80']
  }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  let host = await User.findOne({ email: 'host@demo.com' });
  if (!host) {
    const password = await bcrypt.hash('password123', 10);
    host = await User.create({ name: 'Demo Host', email: 'host@demo.com', password, role: 'host' });
  }
  await Listing.deleteMany({ host: host._id });
  await Listing.insertMany(sampleListings.map((item) => ({ ...item, host: host._id })));
  console.log(`Seeded ${sampleListings.length} sample listings! Demo host login: host@demo.com / password123`);
  process.exit(0);
}

seed().catch((err) => { console.error(err); process.exit(1); });
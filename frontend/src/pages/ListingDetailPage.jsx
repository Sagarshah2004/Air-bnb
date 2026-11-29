import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import api from '../api';

export default function ListingDetailPage({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [bookedRanges, setBookedRanges] = useState([]);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [guestsCount, setGuestsCount] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');

  const loadData = async () => {
    const [lRes, rRes, bRes] = await Promise.all([
      api.get(`/listings/${id}`),
      api.get(`/reviews/listing/${id}`),
      api.get(`/bookings/listing/${id}`)
    ]);
    setListing(lRes.data);
    setReviews(rRes.data);
    setBookedRanges(bRes.data.map(b => ({ start: new Date(b.checkIn), end: new Date(b.checkOut) })));
  };

  useEffect(() => { loadData(); }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/auth');
    try {
      await api.post('/bookings', { listingId: id, checkIn, checkOut, guestsCount });
      setMessage('Booking confirmed!');
      loadData();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Booking failed');
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    try {
      await api.post('/reviews', { listingId: id, rating, comment });
      setComment('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not submit review');
    }
  };

  if (!listing) return <div className="container">Loading details...</div>;

  return (
    <div className="container">
      <h1>{listing.title}</h1>
      <p className="muted">{listing.location.city}, {listing.location.country} · ★ {listing.averageRating} ({listing.reviewCount} reviews)</p>
      <img
        src={listing.images?.[0] || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80'}
        alt={listing.title}
        style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', borderRadius: '12px', margin: '1rem 0' }}
      />

      <div className="split-layout">
        <div>
          <div className="panel">
            <h3>About this space</h3>
            <p style={{ marginTop: '0.5rem' }}>{listing.description}</p>
            <p className="muted" style={{ marginTop: '0.5rem' }}>Up to {listing.maxGuests} guests · Hosted by {listing.host?.name}</p>
          </div>

          <div className="panel">
            <h3>Guest Reviews</h3>
            {user && (
              <form onSubmit={handleReview} style={{ margin: '1rem 0' }}>
                <div className="form-group">
                  <label>Rating (1-5)</label>
                  <select value={rating} onChange={(e) => setRating(e.target.value)}>
                    {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <textarea required placeholder="Share your stay experience..." value={comment} onChange={(e) => setComment(e.target.value)} />
                </div>
                <button type="submit" className="btn-primary">Post Review</button>
              </form>
            )}
            {reviews.map(r => (
              <div key={r._id} style={{ borderTop: '1px solid #e2e8f0', padding: '0.75rem 0' }}>
                <strong>{r.guest?.name}</strong> · ★ {r.rating}
                <p className="muted">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel" style={{ height: 'fit-content' }}>
          <h3>${listing.pricePerNight} <span className="muted">/ night</span></h3>
          <form onSubmit={handleBook} style={{ marginTop: '1rem' }}>
            <div className="form-group">
              <label>Check-in</label>
              <DatePicker selected={checkIn} onChange={setCheckIn} excludeDateIntervals={bookedRanges} minDate={new Date()} required />
            </div>
            <div className="form-group">
              <label>Check-out</label>
              <DatePicker selected={checkOut} onChange={setCheckOut} excludeDateIntervals={bookedRanges} minDate={checkIn || new Date()} required />
            </div>
            <div className="form-group">
              <label>Guests</label>
              <input type="number" min={1} max={listing.maxGuests} value={guestsCount} onChange={(e) => setGuestsCount(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Reserve</button>
            {message && <p style={{ marginTop: '0.75rem', fontWeight: 600 }}>{message}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

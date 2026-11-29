import React, { useState, useEffect } from 'react';
import api from '../api';

export default function TripsPage() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    api.get('/bookings/my-trips').then(res => setTrips(res.data));
  }, []);

  return (
    <div className="container">
      <h2>My Trips</h2>
      {trips.length === 0 ? (
        <p className="muted" style={{ marginTop: '1rem' }}>No bookings yet.</p>
      ) : (
        <div className="grid" style={{ marginTop: '1rem' }}>
          {trips.map(t => (
            <div key={t._id} className="card">
              <div className="card-body">
                <div className="card-title">{t.listing?.title}</div>
                <div className="muted">{new Date(t.checkIn).toLocaleDateString()} → {new Date(t.checkOut).toLocaleDateString()}</div>
                <div className="price">Total: ${t.totalPrice} ({t.status})</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

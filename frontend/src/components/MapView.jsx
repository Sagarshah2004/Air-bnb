import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';

export default function MapView({ listings }) {
  const center = listings.length > 0
    ? [listings[0].location.lat, listings[0].location.lng]
    : [28.6139, 77.2090];

  return (
    <div className="map-box">
      <MapContainer center={center} zoom={4} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {listings.map((item) => (
          <Marker key={item._id} position={[item.location.lat, item.location.lng]}>
            <Popup>
              <strong>{item.title}</strong><br />
              ${item.pricePerNight} / night<br />
              <Link to={`/listings/${item._id}`}>View Stay</Link>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

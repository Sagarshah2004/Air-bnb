# Airbnb Clone (Full Stack Capstone)

Complete implementation covering all 5 modules of the SapphireIQ Full Stack Development project:
1. **Backend Foundation**: Mongoose schemas (`User`, `Listing`, `Booking`, `Review`), REST CRUD APIs, and JWT + role-based middleware.
2. **Frontend Listings & Search**: Responsive grid connected to live `/api/listings` endpoint with city, price, guest capacity, and category filters.
3. **Booking Flow End-to-End**: `react-datepicker` integration with disabled booked date intervals, backend overlap queries, and MongoDB transactional writes.
4. **Maps, Reviews & Host Dashboard**: Interactive Leaflet map markers, post-stay review aggregation (`averageRating` & `reviewCount`), and host property management UI.
5. **Deployment & Polish**: Environment configuration (`.env.example`), lazy image loading, and modular structure ready for Render/Vercel.

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

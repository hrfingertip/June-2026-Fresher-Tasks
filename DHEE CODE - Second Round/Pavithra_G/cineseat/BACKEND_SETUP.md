# CINESEAT - Backend Architecture & Business Logic

## Project Structure

```
booking/
├── models.py           # Database models for all business logic
├── views.py            # REST API endpoints with atomic transactions
├── serializers.py      # Data validation & serialization
├── urls.py             # API routing
├── admin.py            # Django admin panel
└── migrations/         # Database migrations
```

---

## DATABASE MODELS (models.py)

### 1. **Movie Model**
```python
- name: Movie title
- screen: Screen number (Screen 1, Screen 2)
- show_time: Show timing
- total_seats: Total seats in screen
```

### 2. **Seat Model** (State Management)
```python
- movie: Foreign key to Movie
- row: Seat row (A, B, C... H)
- column: Seat number (1-10)
- status: 'available' | 'held' | 'booked' | 'blocked'
- price_category: 'economy' | 'standard' | 'premium'
- held_until: Timestamp when hold expires
- held_by_booking: Link to booking that holds it
```

### 3. **Booking Model** (Core Business Logic)
```python
- booking_id: Unique booking reference (BK20260701XXXX)
- customer_name, email, phone
- movie: Foreign key to Movie
- seats: Many-to-many to Seat
- status: 'pending' | 'confirmed' | 'cancelled' | 'expired'
- seat_count, seat_subtotal, convenience_fee, gst_amount, total_amount
- held_at: When booking was created
- hold_expires_at: When hold expires (10 minutes)
- confirmed_at: When payment confirmed
- payment_status: 'pending' | 'completed' | 'failed' | 'refunded'
- payment_id: Payment gateway reference
```

### 4. **BookingHistory Model** (Audit Trail)
```python
- booking: Foreign key to Booking
- action: 'created' | 'held' | 'confirmed' | 'cancelled' | 'refunded' | 'hold_expired'
- details: Action description
- created_at: Timestamp
```

### 5. **Refund Model** (Refund Tracking with Fee Deduction)
```python
- booking: Foreign key to Booking
- refund_id: Unique refund reference
- original_amount: Total paid
- convenience_fee_deducted: Fee amount removed from refund
- refund_amount: Amount to be refunded (original - fee)
- reason: Cancellation reason
- status: 'pending' | 'processed' | 'failed'
```

---

## REST API ENDPOINTS

### 1. **Movie Listing & Seat Status** (Source of Truth)
```
GET /api/movies/
- Returns all movies with seat states
- Server controls which seats are available/held/booked/blocked

GET /api/movies/{id}/seats/
- Get seats for specific movie

GET /api/movies/{id}/available-seats/
- Get only available seats
```

**Response Example:**
```json
{
  "id": 1,
  "name": "Interstellar",
  "screen": "Screen 1-Wed 6:30 PM",
  "available_count": 65,
  "seats": [
    {
      "seat_id": "A1",
      "row": "A",
      "column": 1,
      "status": "booked",
      "price": 150
    }
  ]
}
```

---

### 2. **Hold Seats** (Initial Booking)
```
POST /api/hold-seats/

BUSINESS LOGIC:
✓ Validates all seats are available
✓ ATOMIC TRANSACTION: Creates booking + updates all seats
✓ Sets 10-minute expiry timer
✓ Prevents race conditions (database lock)
✓ Returns complete booking details
```

**Request:**
```json
{
  "customer_name": "Asha V",
  "customer_email": "asha@example.com",
  "customer_phone": "9876543210",
  "movie_id": 1,
  "seats": ["A1", "A2", "B3"],
  "price_category": "premium"
}
```

**Response (201 Created):**
```json
{
  "booking_id": "BK202607011A2B3C4",
  "status": "held_for_10_minutes",
  "seats": ["A1", "A2", "B3"],
  "seat_count": 3,
  "seat_subtotal": 450.00,
  "convenience_fee": 75.00,
  "gst_amount": 94.50,
  "total_amount": 619.50,
  "hold_expires_at": "2026-07-01T15:42:30Z",
  "payment_url": "/api/confirm-booking/"
}
```

---

### 3. **Confirm Booking** (After Payment)
```
POST /api/confirm-booking/

BUSINESS LOGIC:
✓ Verifies booking exists
✓ Checks hold NOT expired (ALL-OR-NOTHING)
✓ If expired: releases seats, cancels booking
✓ If valid: marks payment completed
✓ Changes seats: 'held' → 'booked'
✓ Generates digital receipt/reader slip
```

**Request:**
```json
{
  "booking_id": "BK202607011A2B3C4",
  "payment_id": "PAY123456789"
}
```

**Response (200 OK) - Digital Receipt:**
```json
{
  "booking_id": "BK202607011A2B3C4",
  "status": "CONFIRMED",
  "receipt_type": "Digital Ticket",
  "customer": {
    "name": "Asha V",
    "email": "asha@example.com",
    "phone": "9876543210"
  },
  "movie": {
    "name": "Interstellar",
    "screen": "Screen 1-Wed 6:30 PM"
  },
  "seats": ["A1", "A2", "B3"],
  "price_breakdown": {
    "seat_count": 3,
    "seat_subtotal": 450.00,
    "convenience_fee": 75.00,
    "gst_18_percent": 94.50,
    "total_paid": 619.50
  },
  "payment": {
    "payment_id": "PAY123456789",
    "status": "SUCCESS",
    "timestamp": "2026-07-01T15:35:30Z"
  },
  "instructions": [
    "Please arrive 15 minutes before show time",
    "Show this ticket at entry gate",
    "Keep booking ID for reference"
  ]
}
```

---

### 4. **Cancel Booking** (Refund Processing)
```
POST /api/cancel-booking/

BUSINESS LOGIC:
✓ Releases all seats back to 'available'
✓ DEDUCTS convenience fee from refund
✓ All-or-nothing: Either fully cancelled or not
✓ Creates refund record with audit trail
✓ Returns refund amount (minus fee)
```

**Request:**
```json
{
  "booking_id": "BK202607011A2B3C4",
  "reason": "Change of plans"
}
```

**Response (200 OK):**
```json
{
  "booking_id": "BK202607011A2B3C4",
  "refund_id": "RF202607015D6E7F8",
  "status": "REFUNDED",
  "original_amount": 619.50,
  "convenience_fee_deducted": 75.00,
  "refund_amount": 544.50,
  "seats_released": ["A1", "A2", "B3"],
  "message": "Refund of rs 544.50 will be processed within 3-5 business days"
}
```

---

### 5. **Get Booking Details**
```
GET /api/booking/{booking_id}/

Returns full booking info + payment status + complete audit trail
```

---

### 6. **Check Expired Holds** (Utility)
```
POST /api/check-expired-holds/

Periodically releases expired holds (call via cron job)
Prevents seats from stuck in 'held' state forever
```

---

## BUSINESS RULES IMPLEMENTATION

### ✅ **1. Hold Expiration (10 minutes)**
```python
# models.py - Booking
def is_hold_expired(self):
    return timezone.now() > self.hold_expires_at

# When confirming payment:
if booking.is_hold_expired():
    # Release all seats
    for seat in booking.seats.all():
        seat.status = 'available'
    booking.status = 'expired'
    return error("Hold expired")
```

### ✅ **2. Refund with Convenience Fee Deduction**
```python
# views.py - CancelBookingAPI
original_amount = booking.total_amount
convenience_fee_deducted = booking.convenience_fee
refund_amount = original_amount - convenience_fee_deducted

# Example:
# Paid: rs 619.50
# Convenience fee: rs 75.00
# Refund: rs 544.50
```

### ✅ **3. All-or-Nothing Booking**
```python
@transaction.atomic  # Database transaction
def post(self, request):
    # ALL SEATS MUST BE AVAILABLE OR FAILS
    for seat_id in seat_ids:
        if seat not in ['available']:
            return error(f'Seat {seat_id} unavailable')
    
    # ALL SEATS UPDATE TOGETHER
    for seat in seats:
        seat.status = 'held'
        seat.save()
    
    # If ANY error occurs above, entire transaction rolls back
```

### ✅ **4. Reader Slip (Digital Receipt)**
```python
# Generated after payment confirmation
receipt = {
    'booking_id': booking.booking_id,
    'status': 'CONFIRMED',
    'customer': {...},
    'movie': {...},
    'seats': [...],
    'price_breakdown': {...},
    'payment': {...},
    'instructions': [...]
}
```

### ✅ **5. Server as Source of Truth**
```python
# UI calls: GET /api/movies/{id}/seats/
# Backend responds with actual database state
# UI cannot override seat status
# All changes must go through API endpoints
```

---

## INSTALLATION & SETUP

### 1. **Install Dependencies**
```bash
pip install django djangorestframework
```

### 2. **Update settings.py**
```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'booking',
]

REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 100
}
```

### 3. **Update cineseat/urls.py**
```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('booking.urls')),
]
```

### 4. **Run Migrations**
```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. **Create Sample Data**
```bash
python manage.py shell
```

```python
from booking.models import Movie, Seat

# Create movie
movie = Movie.objects.create(
    name="Interstellar",
    screen="Screen 1-Wed 6:30 PM",
    show_time="6:30 PM",
    total_seats=80
)

# Create seats
for row in ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']:
    for col in range(1, 11):
        Seat.objects.create(
            movie=movie,
            row=row,
            column=col,
            price_category='standard' if col <= 5 else ('economy' if col <= 8 else 'premium')
        )
```

### 6. **Run Server**
```bash
python manage.py runserver
```

### 7. **Access Admin Panel**
```
http://localhost:8000/admin/
```

---

## JAVASCRIPT FRONTEND INTEGRATION

Update [index.html](index.html) script section:

```javascript
// API BASE URL
const API_BASE = 'http://localhost:8000';

// Load movies and seats
async function loadSeats(movieId) {
    const response = await fetch(`${API_BASE}/api/movies/${movieId}/seats/`);
    return await response.json();
}

// Hold seats
async function holdSeats() {
    const response = await fetch(`${API_BASE}/api/hold-seats/`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            customer_name: "Asha V",
            customer_email: "asha@example.com",
            customer_phone: "9876543210",
            movie_id: 1,
            seats: state.selectedSeats,
            price_category: state.selectedCategory
        })
    });
    return await response.json();
}

// Confirm booking
async function confirmBooking(bookingId, paymentId) {
    const response = await fetch(`${API_BASE}/api/confirm-booking/`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            booking_id: bookingId,
            payment_id: paymentId
        })
    });
    return await response.json();
}
```

---

## DEPLOYMENT CHECKLIST

- [ ] Install Django REST Framework
- [ ] Update settings.py with app registration
- [ ] Update cineseat/urls.py with booking URLs
- [ ] Run migrations
- [ ] Create sample movies & seats
- [ ] Test API endpoints with Postman/curl
- [ ] Update frontend API URLs (API_BASE)
- [ ] Enable CORS if frontend on different domain
- [ ] Set up periodic hold expiration check (cron job)
- [ ] Configure payment gateway integration

---

## API STATUS CODES

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created (booking) |
| 400 | Bad request (invalid data or seats unavailable) |
| 404 | Not found (booking or movie) |
| 500 | Server error |

---

**Server is now the single source of truth. All business logic runs on backend!**

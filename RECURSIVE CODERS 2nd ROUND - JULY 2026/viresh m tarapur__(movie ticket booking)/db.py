import sqlite3
import time
from werkzeug.security import generate_password_hash, check_password_hash

DB_PATH = 'bookings.db'

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            seat_id TEXT NOT NULL,
            booked_at INTEGER NOT NULL,
            expires_at INTEGER NOT NULL
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS admins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL
        )
    ''')
    
    cursor.execute("SELECT id FROM admins WHERE username = 'admin'")
    if not cursor.fetchone():
        hashed_password = generate_password_hash('admin123')
        cursor.execute("INSERT INTO admins (username, password_hash) VALUES (?, ?)", ('admin', hashed_password))
        
    conn.commit()
    conn.close()

def get_active_bookings():
    conn = get_db_connection()
    cursor = conn.cursor()
    now = int(time.time())
    
    cursor.execute("SELECT seat_id, expires_at FROM bookings WHERE expires_at > ?", (now,))
    rows = cursor.fetchall()
    
    active_bookings = {}
    for row in rows:
        remaining = max(0, row['expires_at'] - now)
        active_bookings[row['seat_id']] = {
            'expires_at': row['expires_at'],
            'remaining_seconds': remaining
        }
        
    conn.close()
    return active_bookings

def book_seats(seat_ids):
    conn = get_db_connection()
    cursor = conn.cursor()
    now = int(time.time())
    expires_at = now + 60
    
    try:
        placeholders = ','.join(['?'] * len(seat_ids))
        query = f"SELECT seat_id FROM bookings WHERE expires_at > ? AND seat_id IN ({placeholders})"
        cursor.execute(query, [now] + seat_ids)
        already_booked = [row['seat_id'] for row in cursor.fetchall()]
        
        if already_booked:
            conn.close()
            return False, f"Seats {', '.join(already_booked)} are already booked."
        
        for seat_id in seat_ids:
            cursor.execute(
                "INSERT INTO bookings (seat_id, booked_at, expires_at) VALUES (?, ?, ?)",
                (seat_id, now, expires_at)
            )
        conn.commit()
        conn.close()
        return True, "Success"
    except Exception as e:
        conn.rollback()
        conn.close()
        return False, str(e)

def authenticate_admin(username, password):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT password_hash FROM admins WHERE username = ?", (username,))
    row = cursor.fetchone()
    conn.close()
    
    if row and check_password_hash(row['password_hash'], password):
        return True
    return False

def get_booking_stats():
    conn = get_db_connection()
    cursor = conn.cursor()
    now = int(time.time())
    
    cursor.execute("SELECT COUNT(*) FROM bookings WHERE expires_at > ?", (now,))
    active_count = cursor.fetchone()[0]
    
    cursor.execute("SELECT COUNT(*) FROM bookings WHERE expires_at <= ?", (now,))
    expired_count = cursor.fetchone()[0]
    
    cursor.execute("SELECT COUNT(*) FROM bookings")
    total_count = cursor.fetchone()[0]
    
    cursor.execute("SELECT seat_id, booked_at, expires_at FROM bookings ORDER BY booked_at DESC LIMIT 50")
    history_rows = cursor.fetchall()
    
    history = []
    for row in history_rows:
        status = "Active" if row['expires_at'] > now else "Expired"
        history.append({
            'seat_id': row['seat_id'],
            'booked_at': time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(row['booked_at'])),
            'expires_at': time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(row['expires_at'])),
            'status': status
        })
        
    conn.close()
    
    return {
        'active_bookings': active_count,
        'expired_bookings': expired_count,
        'total_bookings': total_count,
        'total_revenue': total_count * 100,
        'history': history
    }

def clear_all_bookings():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM bookings")
    conn.commit()
    conn.close()

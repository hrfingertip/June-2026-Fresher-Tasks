import os
from flask import Flask, render_template, request, jsonify, session, redirect, url_for
import db

app = Flask(__name__)
app.secret_key = os.urandom(24)

db.init_db()


def login_required(f):
    from functools import wraps
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'admin' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
        return f(*args, **kwargs)
    return decorated_function

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/seats', methods=['GET'])
def get_seats():
    try:
        active_bookings = db.get_active_bookings()
        return jsonify({
            'success': True,
            'bookings': active_bookings
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/book', methods=['POST'])
def book():
    data = request.get_json()
    if not data or 'seats' not in data:
        return jsonify({'success': False, 'error': 'No seats specified'}), 400
    
    seat_ids = data['seats']
    if not isinstance(seat_ids, list) or len(seat_ids) == 0:
        return jsonify({'success': False, 'error': 'Invalid seat data'}), 400
        
    success, message = db.book_seats(seat_ids)
    if success:
        return jsonify({'success': True, 'message': 'Seats booked successfully'})
    else:
        return jsonify({'success': False, 'error': message}), 400

@app.route('/admin', methods=['GET', 'POST'])
def admin():
    error = None
    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')
        
        if db.authenticate_admin(username, password):
            session['admin'] = username
            return redirect(url_for('admin'))
        else:
            error = "Invalid username or password"
            
    if 'admin' in session:
        return render_template('admin.html')
        
    return render_template('admin_login.html', error=error)

@app.route('/admin/logout')
def admin_logout():
    session.pop('admin', None)
    return redirect(url_for('admin'))

@app.route('/api/admin/stats', methods=['GET'])
@login_required
def admin_stats():
    try:
        stats = db.get_booking_stats()
        return jsonify({
            'success': True,
            'stats': stats
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/admin/clear', methods=['POST'])
@login_required
def admin_clear():
    try:
        db.clear_all_bookings()
        return jsonify({'success': True, 'message': 'All bookings cleared successfully'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)

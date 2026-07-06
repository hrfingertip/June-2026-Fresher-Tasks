document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('seats-grid');
    const ticketCountEl = document.getElementById('ticket-count');
    const totalPriceEl = document.getElementById('total-price');
    const selectedSeatsListEl = document.getElementById('selected-seats-list');
    const bookBtn = document.getElementById('book-btn');
    const toastEl = document.getElementById('toast');

    const ticketPrice = 100;
    let selectedSeats = new Set();
    let soldSeats = {};

    function generateSeats() {
        gridContainer.innerHTML = '';
        for (let r = 1; r <= 10; r++) {
            const rowEl = document.createElement('div');
            rowEl.className = 'seat-row';
            
            if (r === 3) {
                rowEl.classList.add('spacer-row');
                const label = document.createElement('div');
                label.className = 'row-label';
                label.textContent = r;
                rowEl.appendChild(label);
                gridContainer.appendChild(rowEl);
                continue;
            }
            
            const label = document.createElement('div');
            label.className = 'row-label';
            label.textContent = r;
            rowEl.appendChild(label);
            
            for (let c = 1; c <= 10; c++) {
                let exists = true;
                
                if (r === 4 && c > 8) exists = false;
                if (r === 10 && (c < 3 || c > 8)) exists = false;
                
                if (exists) {
                    const seatEl = document.createElement('div');
                    seatEl.className = 'seat';
                    seatEl.textContent = c;
                    
                    const seatId = `${r}-${c}`;
                    seatEl.id = `seat-${seatId}`;
                    seatEl.dataset.row = r;
                    seatEl.dataset.seat = c;
                    
                    const tooltip = document.createElement('span');
                    tooltip.className = 'seat-tooltip';
                    tooltip.id = `tooltip-${seatId}`;
                    seatEl.appendChild(tooltip);
                    
                    seatEl.addEventListener('click', () => toggleSeat(seatId));
                    rowEl.appendChild(seatEl);
                } else {
                    const spacerEl = document.createElement('div');
                    spacerEl.className = 'seat-spacer';
                    rowEl.appendChild(spacerEl);
                }
            }
            gridContainer.appendChild(rowEl);
        }
    }

    function toggleSeat(seatId) {
        const seatEl = document.getElementById(`seat-${seatId}`);
        if (seatEl.classList.contains('sold')) return;
        
        if (selectedSeats.has(seatId)) {
            selectedSeats.delete(seatId);
            seatEl.classList.remove('selected');
        } else {
            selectedSeats.add(seatId);
            seatEl.classList.add('selected');
        }
        
        updateSummary();
    }

    function updateSummary() {
        const count = selectedSeats.size;
        ticketCountEl.textContent = count;
        totalPriceEl.textContent = `$${count * ticketPrice}`;
        
        if (count === 0) {
            selectedSeatsListEl.textContent = 'None';
            bookBtn.disabled = true;
        } else {
            selectedSeatsListEl.innerHTML = '';
            Array.from(selectedSeats).forEach(seatId => {
                const [r, c] = seatId.split('-');
                const chip = document.createElement('span');
                chip.className = 'seat-chip';
                chip.textContent = `R${r} S${c}`;
                selectedSeatsListEl.appendChild(chip);
            });
            bookBtn.disabled = false;
        }
    }

    async function fetchSeatState() {
        try {
            const response = await fetch('/api/seats');
            const data = await response.json();
            
            if (data.success) {
                soldSeats = data.bookings;
                syncSeatsUI();
            }
        } catch (error) {
            console.error("Error fetching seat state:", error);
        }
    }

    function syncSeatsUI() {
        const seats = document.querySelectorAll('.seat');
        
        seats.forEach(seatEl => {
            const r = seatEl.dataset.row;
            const c = seatEl.dataset.seat;
            const seatId = `${r}-${c}`;
            const tooltip = document.getElementById(`tooltip-${seatId}`);
            
            if (soldSeats[seatId]) {
                seatEl.className = 'seat sold';
                
                if (selectedSeats.has(seatId)) {
                    selectedSeats.delete(seatId);
                    updateSummary();
                    showToast(`Seat Row ${r} Seat ${c} was booked by someone else!`, 'error');
                }
                
                const remaining = soldSeats[seatId].remaining_seconds;
                if (tooltip) {
                    tooltip.textContent = `Sold! Releases in ${remaining}s`;
                }
            } else {
                if (seatEl.classList.contains('sold')) {
                    seatEl.className = 'seat';
                    if (tooltip) tooltip.textContent = '';
                }
                
                if (selectedSeats.has(seatId)) {
                    seatEl.classList.add('selected');
                }
            }
        });
    }

    function runLocalTimer() {
        setInterval(() => {
            let needsSync = false;
            Object.keys(soldSeats).forEach(seatId => {
                if (soldSeats[seatId].remaining_seconds > 0) {
                    soldSeats[seatId].remaining_seconds--;
                    const tooltip = document.getElementById(`tooltip-${seatId}`);
                    if (tooltip) {
                        tooltip.textContent = `Sold! Releases in ${soldSeats[seatId].remaining_seconds}s`;
                    }
                } else {
                    delete soldSeats[seatId];
                    needsSync = true;
                }
            });
            if (needsSync) {
                syncSeatsUI();
            }
        }, 1000);
    }

    async function bookSelectedSeats() {
        if (selectedSeats.size === 0) return;
        
        bookBtn.disabled = true;
        bookBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
        
        const payload = {
            seats: Array.from(selectedSeats)
        };
        
        try {
            const response = await fetch('/api/book', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            
            const data = await response.json();
            
            if (data.success) {
                showToast("Booking Successful! Seats held for 1 minute.", "success");
                selectedSeats.clear();
                updateSummary();
                await fetchSeatState();
            } else {
                showToast(`Booking Failed: ${data.error}`, "error");
                await fetchSeatState();
            }
        } catch (error) {
            showToast("Server communication error. Try again.", "error");
            console.error(error);
        } finally {
            bookBtn.innerHTML = '<i class="fa-solid fa-ticket"></i> Book Now';
            updateSummary();
        }
    }

    function showToast(message, type = 'success') {
        toastEl.textContent = message;
        toastEl.className = `toast ${type}`;
        
        if (window.toastTimeout) clearTimeout(window.toastTimeout);
        
        window.toastTimeout = setTimeout(() => {
            toastEl.className = 'toast hidden';
        }, 4000);
    }

    generateSeats();
    fetchSeatState();
    runLocalTimer();
    
    setInterval(fetchSeatState, 2000);

    bookBtn.addEventListener('click', bookSelectedSeats);
});

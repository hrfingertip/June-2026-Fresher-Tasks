let movies = [], activeShowId = null, activeUserId = 'Asha', seatStates = {};
const localSelection = new Set();
let holdExpiresAt = null, holdDurationMs = 300000, timerInterval = null, currentStep = 1;

const userProfileSelect = document.getElementById('user-profile');
const moviesRow = document.getElementById('movies-row');
const seatsGrid = document.getElementById('seats-grid');
const rowLabelsLeft = document.getElementById('row-labels-left');
const rowLabelsRight = document.getElementById('row-labels-right');
const selectedBadges = document.getElementById('selected-badges-container');
const btnPrimaryAction = document.getElementById('btn-primary-action');
const btnCancelCheckout = document.getElementById('btn-cancel-checkout');
const concurrencyAlert = document.getElementById('concurrency-alert');
const concurrencyAlertText = document.getElementById('concurrency-alert-text');
const holdTimerWidget = document.getElementById('hold-timer-widget');
const countdownText = document.getElementById('countdown-text');
const timerProgressFill = document.getElementById('timer-progress-fill');

const btnTabBook = document.getElementById('btn-tab-book');
const btnTabBookings = document.getElementById('btn-tab-bookings');
const bookingWorkspace = document.getElementById('booking-workspace');
const bookingsWorkspace = document.getElementById('bookings-workspace');
const bookingsProfileName = document.getElementById('bookings-profile-name');
const bookingsGridList = document.getElementById('bookings-grid-list');

const billingCardTitle = document.getElementById('billing-card-title');
const billingMovieInfo = document.getElementById('billing-movie-info');
const calcSeatCount = document.getElementById('calc-seat-count');
const calcSubtotal = document.getElementById('calc-subtotal');
const calcConvenience = document.getElementById('calc-convenience');
const calcGst = document.getElementById('calc-gst');
const calcTotal = document.getElementById('calc-total');

const successModal = document.getElementById('success-modal');
const receiptMovieTitle = document.getElementById('receipt-movie-title');
const receiptSeatsVal = document.getElementById('receipt-seats-val');
const receiptTimeVal = document.getElementById('receipt-time-val');
const receiptIdVal = document.getElementById('receipt-id-val');
const btnCloseReceipt = document.getElementById('btn-close-receipt');

async function initApp() {
    userProfileSelect.addEventListener('change', handleProfileChange);
    btnTabBook.addEventListener('click', () => switchTab('book'));
    btnTabBookings.addEventListener('click', () => switchTab('bookings'));
    btnPrimaryAction.addEventListener('click', handlePrimaryAction);
    btnCancelCheckout.addEventListener('click', handleCancelCheckout);
    btnCloseReceipt.addEventListener('click', () => successModal.classList.add('hidden'));

    const response = await fetch('/api/shows');
    movies = await response.json();
    renderMovies();
    if (movies.length > 0) selectMovie(movies[0].id);
    setInterval(pollSeatStates, 3000);
}

function renderMovies() {
    moviesRow.innerHTML = movies.map(s => `
        <div class="movie-card" id="movie-card-${s.id}" onclick="selectMovie('${s.id}')">
            <h3>${s.title}</h3>
            <div class="movie-card-details">${s.screen}<br>${s.day} ${s.time}</div>
            <div class="movie-card-footer"><span class="seats-left-badge" id="seats-left-${s.id}">${s.seatsLeft} seats left</span></div>
        </div>
    `).join('');
}

async function selectMovie(showId) {
    if (activeShowId === showId) return;
    localSelection.clear();
    holdExpiresAt = null;
    stopCountdownTimer();
    currentStep = 1;
    concurrencyAlert.classList.add('hidden');
    activeShowId = showId;

    document.querySelectorAll('.movie-card').forEach(c => c.classList.remove('active'));
    document.getElementById(`movie-card-${showId}`)?.classList.add('active');

    const show = movies.find(m => m.id === showId);
    billingMovieInfo.innerText = `${show.title} · ${show.screen}`;

    await fetchSeatLayout(showId);
    updateSummaryPanel();
}

async function fetchSeatLayout(showId) {
    const response = await fetch(`/api/seats?showId=${showId}`);
    const data = await response.json();
    seatStates = data.seats;

    localSelection.clear();
    Object.keys(seatStates).forEach(id => {
        if (seatStates[id].status === 'held' && seatStates[id].heldBy === activeUserId) {
            localSelection.add(id);
        }
    });
    renderSeatGrid();
}

async function pollSeatStates() {
    if (!activeShowId) return;
    const response = await fetch(`/api/seats?showId=${activeShowId}`);
    const data = await response.json();
    const fresh = data.seats;

    document.getElementById(`seats-left-${activeShowId}`).innerText = `${data.show.seatsLeft} seats left`;

    Object.keys(fresh).forEach(id => {
        if (localSelection.has(id) && (fresh[id].status === 'booked' || (fresh[id].status === 'held' && fresh[id].heldBy !== activeUserId))) {
            localSelection.delete(id);
            concurrencyAlertText.innerText = `Seat ${id} was taken or locked by another user.`;
            concurrencyAlert.classList.remove('hidden');
            if (currentStep === 2 && localSelection.size === 0) handleCancelCheckout();
        }
        seatStates[id] = fresh[id];
        updateSeatDOM(id);
    });
    updateSummaryPanel();
}

function renderSeatGrid() {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    rowLabelsLeft.innerHTML = rowLabelsRight.innerHTML = rows.map(r => `<div class="row-label-char">${r}</div>`).join('');

    let gridHTML = '';
    rows.forEach(r => {
        for (let col = 1; col <= 10; col++) {
            if (col === 6) gridHTML += `<div class="aisle-spacer"></div>`;
            const id = `${r}${col}`;
            const tier = (r === 'A' || r === 'B') ? 'premium-tier' : (r === 'H' ? 'economy-tier' : 'standard-tier');
            gridHTML += `<div class="seat ${tier}" id="seat-${id}" onclick="handleSeatTap('${id}')">${id}</div>`;
        }
    });
    seatsGrid.innerHTML = gridHTML;
    Object.keys(seatStates).forEach(id => updateSeatDOM(id));
}

function updateSeatDOM(id) {
    const el = document.getElementById(`seat-${id}`);
    if (!el) return;
    el.className = el.className.split(' ').filter(c => c.endsWith('-tier')).join(' ') + ' seat';
    
    const state = seatStates[id];
    if (state.status === 'booked') el.classList.add('booked');
    else if (state.status === 'held') el.classList.add(state.heldBy === activeUserId ? 'selected' : 'held');
    else el.classList.add(localSelection.has(id) ? 'selected' : 'available');
}

function handleSeatTap(id) {
    if (currentStep === 2) return;
    const s = seatStates[id];
    if (!s || s.status === 'booked') return;
    if (s.status === 'held' && s.heldBy !== activeUserId) {
        concurrencyAlertText.innerText = `Seat ${id} is already held by ${s.heldBy}`;
        concurrencyAlert.classList.remove('hidden');
        return;
    }
    concurrencyAlert.classList.add('hidden');
    if (localSelection.has(id)) localSelection.delete(id);
    else localSelection.add(id);
    updateSeatDOM(id);
    updateSummaryPanel();
}

function updateSummaryPanel() {
    if (localSelection.size === 0) {
        selectedBadges.innerHTML = '<span class="no-selection">No seats selected</span>';
        btnPrimaryAction.disabled = true;
    } else {
        selectedBadges.innerHTML = Array.from(localSelection).map(id => `<span class="seat-badge">${id}</span>`).join('');
        btnPrimaryAction.disabled = false;
    }

    let subtotal = 0;
    localSelection.forEach(id => {
        const row = id[0];
        subtotal += (row === 'A' || row === 'B') ? 350 : (row === 'H' ? 150 : 250);
    });

    const count = localSelection.size, fee = count * 25, gst = Math.round((subtotal + fee) * 0.18), total = subtotal + fee + gst;
    calcSeatCount.innerText = count;
    calcSubtotal.innerText = `₹${subtotal.toLocaleString('en-IN')}`;
    calcConvenience.innerText = `₹${fee.toLocaleString('en-IN')}`;
    calcGst.innerText = `₹${gst.toLocaleString('en-IN')}`;
    calcTotal.innerText = `₹${total.toLocaleString('en-IN')}`;

    if (currentStep === 1) {
        billingCardTitle.innerText = "Your selection";
        btnPrimaryAction.innerHTML = "<span>Hold seats & continue &gt;</span>";
        btnCancelCheckout.classList.add('hidden');
    } else {
        billingCardTitle.innerText = "Confirm & pay";
        btnPrimaryAction.innerHTML = "<span>Confirm booking</span>";
        btnCancelCheckout.classList.remove('hidden');
    }
}

async function handlePrimaryAction() {
    if (localSelection.size === 0) return;
    btnPrimaryAction.disabled = true;
    concurrencyAlert.classList.add('hidden');

    if (currentStep === 1) {
        const res = await fetch('/api/hold', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ showId: activeShowId, seats: Array.from(localSelection), userId: activeUserId })
        });
        const result = await res.json();
        if (res.ok && result.success) {
            currentStep = 2;
            holdExpiresAt = result.expiresAt;
            holdDurationMs = result.holdDurationMs;
            startCountdownTimer();
        } else {
            concurrencyAlertText.innerText = result.error || 'Seat lock failed.';
            concurrencyAlert.classList.remove('hidden');
        }
    } else {
        const res = await fetch('/api/pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ showId: activeShowId, seats: Array.from(localSelection), userId: activeUserId })
        });
        const result = await res.json();
        if (res.ok && result.success) {
            receiptMovieTitle.innerText = result.movieTitle;
            receiptSeatsVal.innerText = result.seatsBooked.join(', ');
            receiptTimeVal.innerText = result.time;
            receiptIdVal.innerText = result.bookingId;
            successModal.classList.remove('hidden');
            localSelection.clear();
            stopCountdownTimer();
            currentStep = 1;
        } else {
            concurrencyAlertText.innerText = result.error || 'Checkout confirmation failed.';
            concurrencyAlert.classList.remove('hidden');
            handleCancelCheckout();
        }
    }
    await fetchSeatLayout(activeShowId);
    updateSummaryPanel();
}

async function handleCancelCheckout() {
    if (currentStep === 2 && localSelection.size > 0) {
        await fetch('/api/release', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ showId: activeShowId, seats: Array.from(localSelection), userId: activeUserId })
        });
    }
    stopCountdownTimer();
    localSelection.clear();
    currentStep = 1;
    concurrencyAlert.classList.add('hidden');
    await fetchSeatLayout(activeShowId);
    updateSummaryPanel();
}

async function handleProfileChange(e) {
    if (currentStep === 2 && localSelection.size > 0) {
        if (!confirm("Switching booking profiles will release your locked seats. Proceed?")) {
            userProfileSelect.value = activeUserId;
            return;
        }
        await handleCancelCheckout();
    }
    activeUserId = e.target.value;
    localSelection.clear();
    currentStep = 1;
    concurrencyAlert.classList.add('hidden');
    stopCountdownTimer();
    if (!bookingsWorkspace.classList.contains('hidden')) fetchBookings();
    await fetchSeatLayout(activeShowId);
    updateSummaryPanel();
}

function switchTab(tabName) {
    const isBook = tabName === 'book';
    btnTabBook.classList.toggle('active', isBook);
    btnTabBookings.classList.toggle('active', !isBook);
    bookingWorkspace.classList.toggle('hidden', !isBook);
    bookingsWorkspace.classList.toggle('hidden', isBook);
    if (isBook) pollSeatStates();
    else fetchBookings();
}

async function fetchBookings() {
    bookingsProfileName.innerText = activeUserId;
    const res = await fetch(`/api/bookings?userId=${activeUserId}`);
    const list = await res.json();
    
    if (list.length === 0) {
        bookingsGridList.innerHTML = '<span class="no-bookings">No bookings recorded yet.</span>';
    } else {
        bookingsGridList.innerHTML = list.map(b => `
            <div class="booked-card">
                <div class="booked-header"><span class="booked-ref">${b.bookingId}</span><span class="booked-amount">₹${b.totalPaid.toLocaleString('en-IN')}</span></div>
                <div class="booked-body">
                    <span class="booked-movie">${b.movieTitle}</span><span class="booked-time">${b.time}</span>
                    <div class="booked-seats-row">${b.seatsBooked.map(s => `<span class="booked-seat-badge">${s}</span>`).join('')}</div>
                </div>
                <div class="booked-footer">
                    ${b.isLocked ? '<div class="locked-indicator">🔒 Locked (within 2h)</div>' : `<button class="btn-cancel-ticket" onclick="cancelTicket('${b.bookingId}')">Cancel</button>`}
                </div>
            </div>
        `).join('');
    }
}

async function cancelTicket(bookingId) {
    if (!confirm(`Are you sure you want to cancel booking ${bookingId}?`)) return;
    const res = await fetch('/api/bookings/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, userId: activeUserId })
    });
    const result = await res.json();
    if (res.ok && result.success) {
        alert(`Booking Canceled successfully.\nRefund of ₹${result.refundAmount.toLocaleString('en-IN')} has been processed.\n(Convenience fee of ₹${result.convenienceFeeRetained} was retained).`);
        fetchBookings();
    } else {
        alert(result.error || 'Failed to cancel.');
    }
}

function startCountdownTimer() {
    stopCountdownTimer();
    if (!holdExpiresAt) return;
    holdTimerWidget.classList.remove('hidden');
    function tick() {
        const diff = holdExpiresAt - Date.now();
        if (diff <= 0) { stopCountdownTimer(); handleTimeout(); return; }
        const mins = Math.floor(diff / 60000).toString().padStart(2, '0');
        const secs = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
        countdownText.innerText = `${mins}:${secs}`;
        timerProgressFill.style.width = `${Math.max(0, (diff / holdDurationMs) * 100)}%`;
    }
    tick();
    timerInterval = setInterval(tick, 1000);
}

function stopCountdownTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    holdTimerWidget.classList.add('hidden');
}

function handleTimeout() {
    currentStep = 1;
    localSelection.clear();
    concurrencyAlertText.innerText = "Hold expired! Seats were released.";
    concurrencyAlert.classList.remove('hidden');
    fetchSeatLayout(activeShowId);
    updateSummaryPanel();
}

window.cancelTicket = cancelTicket;
initApp();

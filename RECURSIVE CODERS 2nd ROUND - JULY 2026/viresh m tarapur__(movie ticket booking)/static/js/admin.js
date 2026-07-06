document.addEventListener('DOMContentLoaded', () => {
    const statTotal = document.getElementById('stat-total');
    const statActive = document.getElementById('stat-active');
    const statExpired = document.getElementById('stat-expired');
    const statRevenue = document.getElementById('stat-revenue');
    const logsBody = document.getElementById('bookings-log-body');
    
    const clearBtn = document.getElementById('clear-btn');
    const confirmModal = document.getElementById('confirm-modal');
    const confirmYes = document.getElementById('confirm-yes');
    const confirmNo = document.getElementById('confirm-no');
    
    const toastEl = document.getElementById('toast');

    async function fetchStats() {
        try {
            const response = await fetch('/api/admin/stats');
            
            if (response.status === 401) {
                window.location.href = '/admin';
                return;
            }
            
            const data = await response.json();
            if (data.success) {
                updateDashboard(data.stats);
            }
        } catch (error) {
            console.error("Error loading admin stats:", error);
        }
    }

    function updateDashboard(stats) {
        statTotal.textContent = stats.total_bookings;
        statActive.textContent = stats.active_bookings;
        statExpired.textContent = stats.expired_bookings;
        statRevenue.textContent =  (stats.total_revenue || 0);
        
        if (!stats.history || stats.history.length === 0) {
            logsBody.innerHTML = `
                <tr>
                    <td colspan="4" class="no-data">
                        <i class="fa-solid fa-folder-open" style="font-size: 1.5rem; display:block; margin-bottom:8px;"></i>
                        No booking logs found.
                    </td>
                </tr>
            `;
            return;
        }
        
        let htmlContent = '';
        stats.history.forEach(log => {
            const [row, seat] = log.seat_id.split('-');
            const statusClass = log.status.toLowerCase();
            const badgeClass = log.status === 'Active' ? 'badge active' : 'badge expired';
            
            htmlContent += `
                <tr>
                    <td><strong>Row ${row} Seat ${seat}</strong></td>
                    <td>${log.booked_at}</td>
                    <td>${log.expires_at}</td>
                    <td><span class="${badgeClass}">${log.status}</span></td>
                </tr>
            `;
        });
        
        logsBody.innerHTML = htmlContent;
    }

    async function clearBookings() {
        try {
            const response = await fetch('/api/admin/clear', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const data = await response.json();
            
            if (data.success) {
                showToast("All bookings have been successfully cleared!", "success");
                fetchStats();
            } else {
                showToast(`Failed to clear: ${data.error}`, "error");
            }
        } catch (error) {
            showToast("Server error. Could not clear bookings.", "error");
        }
    }

    clearBtn.addEventListener('click', () => {
        confirmModal.classList.remove('hidden');
    });

    confirmNo.addEventListener('click', () => {
        confirmModal.classList.add('hidden');
    });

    confirmYes.addEventListener('click', () => {
        confirmModal.classList.add('hidden');
        clearBookings();
    });

    function showToast(message, type = 'success') {
        toastEl.textContent = message;
        toastEl.className = `toast ${type}`;
        
        if (window.toastTimeout) clearTimeout(window.toastTimeout);
        
        window.toastTimeout = setTimeout(() => {
            toastEl.className = 'toast hidden';
        }, 4000);
    }

    fetchStats();
    setInterval(fetchStats, 2000);
});

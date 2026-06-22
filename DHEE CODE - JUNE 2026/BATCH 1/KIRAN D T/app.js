let expenses = [];

function addExpense() {
    const desc = document.getElementById("desc").value.trim();
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (!desc || !amount || !date) {
        alert("Fill all fields");
        return;
    }

    expenses.push({
        desc,
        amount: Number(amount),
        category,
        date
    });

    expenses.sort((a, b) => new Date(b.date) - new Date(a.date));

    applyFilters();

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
}

function displayExpenses(data) {
    const table = document.getElementById("expenseTable");
    table.innerHTML = "";

    data.forEach((exp, index) => {
        const row = `
            <tr>
                <td>${exp.desc}</td>
                <td>₹${exp.amount}</td>
                <td>${exp.category}</td>
                <td>${exp.date}</td>
                <td><button onclick="deleteExpense(${index})">X</button></td>
            </tr>
        `;
        table.innerHTML += row;
    });

    updateTotal(data);
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    applyFilters();
}

function updateTotal(data) {
    let total = 0;
    expenses.forEach(e => total += e.amount);
    document.getElementById("total").innerText = total;

    let filtered = 0;
    data.forEach(e => filtered += e.amount);
    document.getElementById("filteredTotal").innerText = filtered;
}

function applyFilters() {
    const cat = document.getElementById("filterCategory").value;
    const date = document.getElementById("filterDate").value;

    let filtered = expenses;

    if (cat !== "All") {
        filtered = filtered.filter(e => e.category === cat);
    }

    if (date) {
        filtered = filtered.filter(e => e.date === date);
    }

    displayExpenses(filtered);
}
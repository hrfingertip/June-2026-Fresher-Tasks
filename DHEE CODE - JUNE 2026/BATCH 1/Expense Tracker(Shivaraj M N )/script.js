const expenseForm = document.getElementById('expense-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');
const addExpenseButton = document.getElementById('add-expense');
const expensesBody = document.getElementById('expenses-body');
const totalSpentElement = document.getElementById('total-spent');
const transactionCountElement = document.getElementById('transaction-count');
const categoryAmountElements = document.querySelectorAll('[data-category]');

const categories = ['Food', 'Bills', 'Shopping', 'Entertainment', 'Health', 'Transport'];
let expenses = [];

function formatCurrency(value) {
    return '$' + Number(value).toFixed(2);
}

function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        return '-';
    }
    return date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function buildStatus(amount) {
    return amount > 0 ? 'Recorded' : 'Pending';
}

function clearEmptyRow() {
    const emptyRow = expensesBody.querySelector('.empty-row');
    if (emptyRow) {
        emptyRow.remove();
    }
}

function renderExpenses() {
    expensesBody.innerHTML = '';

    if (expenses.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.classList.add('empty-row');
        emptyRow.innerHTML = '<td colspan="5">No expenses yet</td>';
        expensesBody.appendChild(emptyRow);
        return;
    }

    expenses.forEach(expense => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${expense.description}</td>
            <td>${expense.category}</td>
            <td>${formatDate(expense.date)}</td>
            <td>${formatCurrency(expense.amount)}</td>
            <td>${buildStatus(expense.amount)}</td>
        `;
        expensesBody.appendChild(row);
    });
}

function updateSummary() {
    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const categoryTotals = categories.reduce((acc, category) => {
        acc[category] = 0;
        return acc;
    }, {});

    expenses.forEach(expense => {
        if (categoryTotals.hasOwnProperty(expense.category)) {
            categoryTotals[expense.category] += expense.amount;
        }
    });

    totalSpentElement.textContent = formatCurrency(totalSpent);
    transactionCountElement.textContent = `${expenses.length} transaction${expenses.length === 1 ? '' : 's'}`;

    categoryAmountElements.forEach(element => {
        const category = element.getAttribute('data-category');
        element.textContent = formatCurrency(categoryTotals[category] || 0);
    });
}

function resetForm() {
    expenseForm.reset();
    dateInput.value = '';
    categoryInput.value = '';
}

function addExpense() {
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if (!description) {
        alert('Please enter a description.');
        return;
    }

    if (!category) {
        alert('Please select a category.');
        return;
    }

    if (Number.isNaN(amount) || amount <= 0) {
        alert('Please enter a valid amount greater than zero.');
        return;
    }

    if (!date) {
        alert('Please choose a date.');
        return;
    }

    expenses.push({
        description,
        amount,
        category,
        date
    });

    renderExpenses();
    updateSummary();
    resetForm();
}

addExpenseButton.addEventListener('click', addExpense);
expenseForm.addEventListener('submit', event => {
    event.preventDefault();
    addExpense();
});

renderExpenses();
updateSummary();

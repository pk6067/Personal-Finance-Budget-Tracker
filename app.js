// --- Dom Elements Core Registry ---
const balanceEl = document.getElementById('total-balance');
const incomeEl = document.getElementById('total-income');
const expensesEl = document.getElementById('total-expenses');
const listEl = document.getElementById('transaction-list');
const formEl = document.getElementById('transaction-form');
const textEl = document.getElementById('text');
const amountEl = document.getElementById('amount');
const categoryEl = document.getElementById('category');

// --- Global Application State Variables ---
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let expenseChart = null;

// --- Helper Functions: Math & Calculations ---
function formatCurrency(num) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
}

// --- Dynamic View Engine Logic ---
function updateDOM() {
    // 1. Reset current list content
    listEl.innerHTML = '';

    // 2. Render each historical record
    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? '-' : '+';
        const itemClass = transaction.amount < 0 ? 'minus' : 'plus';
        const li = document.createElement('li');

        li.classList.add(itemClass);
        li.innerHTML = `
            <div class="details">
                <strong>${transaction.text}</strong>
                <span class="category-tag">${transaction.category}</span>
            </div>
            <div>
                <span>${sign}${formatCurrency(Math.abs(transaction.amount))}</span>
                <button class="delete-btn" onclick="removeTransaction(${transaction.id})">Delete</button>
            </div>
        `;
        listEl.appendChild(li);
    });

    // 3. Compute Metrics
    const amounts = transactions.map(t => t.amount);
    const total = amounts.reduce((acc, item) => (acc += item), 0);
    const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0);
    const expense = amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1;

    // 4. Update UI Text
    balanceEl.innerText = formatCurrency(total);
    incomeEl.innerText = `+${formatCurrency(income)}`;
    expensesEl.innerText = `-${formatCurrency(expense)}`;

    // 5. Re-render visual charts
    updateChart();
}

// --- ChartJS Integration Engine ---
function updateChart() {
    const ctx = document.getElementById('expense-chart').getContext('2d');
    
    // Aggregate absolute expense totals strictly by their category properties
    const categories = ['Food', 'Rent', 'Entertainment', 'Transport', 'Other'];
    const dataValues = categories.map(cat => {
        return transactions
            .filter(t => t.category === cat && t.amount < 0)
            .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    });

    // Destroy existing canvas instance context to prevent memory leak bugs
    if (expenseChart) {
        expenseChart.destroy();
    }

    // Initialize new Chart instance
    expenseChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: dataValues,
                backgroundColor: ['#f87171', '#60a5fa', '#fbbf24', '#34d399', '#a78bfa'],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

// --- Event Handlers & LocalStorage Engine ---
function addTransaction(e) {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: textEl.value,
        amount: parseFloat(amountEl.value),
        category: categoryEl.value
    };

    transactions.push(transaction);
    updateLocalStorage();
    updateDOM();

    // Reset Form fields smoothly
    formEl.reset();
}

function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    updateDOM();
}

function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// --- App Bootstrap Initialization ---
formEl.addEventListener('submit', addTransaction);
window.onload = updateDOM;

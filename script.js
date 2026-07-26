const transactionForm = document.getElementById("transaction-form");
const transactionName = document.getElementById("transaction-name");
const transactionAmount = document.getElementById("transaction-amount");
const transactionType = document.getElementById("transaction-type");
const transactionList = document.getElementById("transaction-list");
const balance = document.getElementById("balance");
const errorMessage = document.getElementById("error-message");

let transactions = [];

transactionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = transactionName.value.trim();
    const amount = parseFloat(transactionAmount.value);
    const type = transactionType.value;

    if (name === "") {
        errorMessage.textContent = "Please enter a transaction name.";
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        errorMessage.textContent = "Amount must be greater than zero.";
        return;
    }

    errorMessage.textContent = "";

    const transaction = {
        id: Date.now(),
        name,
        amount,
        type,
        date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);

    saveTransactions();
    refreshUI();
    transactionForm.reset();
});

function updateTransactionList() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            "<p class='empty'>No transactions yet.</p>";
        return;
    }

    transactions.forEach(function (transaction) {

        const li = document.createElement("li");

        const info = document.createElement("div");

        const title = document.createElement("h4");

        const typeText = document.createElement("small");

        const date = document.createElement("small");

        const actions = document.createElement("div");

        const amount = document.createElement("strong");

        const deleteBtn = document.createElement("button");

        title.textContent = transaction.name;
        typeText.textContent = transaction.type;
        date.textContent = transaction.date;

        amount.textContent = `${transaction.amount}$`;

        deleteBtn.textContent = "🗑️";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function () {

            if (confirm("Delete this transaction?")) {
                deleteTransaction(transaction.id);
            }

        });

        info.appendChild(title);
        info.appendChild(typeText);
        info.appendChild(document.createElement("br"));
        info.appendChild(date);

        actions.classList.add("actions");

        actions.appendChild(amount);
        actions.appendChild(deleteBtn);

        li.classList.add("transaction");

        if (transaction.type === "income") {
            li.classList.add("income");
        } else {
            li.classList.add("expense");
        }

        li.appendChild(info);
        li.appendChild(actions);

        transactionList.appendChild(li);

    });

}

function updateBalance() {

    let total = 0;

    transactions.forEach(function (transaction) {

        if (transaction.type === "income") {
            total += transaction.amount;
        } else {
            total -= transaction.amount;
        }

    });

    balance.textContent = `${total}$`;

}

function deleteTransaction(id) {

    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    refreshUI();

}

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

function getTransactions() {

    const storedTransactions =
        localStorage.getItem("transactions");

    if (storedTransactions) {

        transactions = JSON.parse(storedTransactions);

    }

}

function refreshUI() {

    updateTransactionList();
    updateBalance();

}

getTransactions();
refreshUI();
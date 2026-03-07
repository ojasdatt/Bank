let balance = 0;

const amountInput = document.getElementById("transaction-amount");

const balanceText = document.getElementById("bal");

const creditBtn = document.querySelector(".btn-credit");

const debitBtn = document.querySelector(".btn-debit");



creditBtn.addEventListener("click", function () {

    let amount = Number(amountInput.value);
    if (amountInput.value === "") {
        alert("Please enter a transaction amount.");
        return;
    }
    if (amount === 0) {
        alert("Transaction amount must be greater than 0.");
        return;
    }
    if (amount < 0) {
        alert("Amount cannot be negative.");
        return;
    }
    balance += amount;

    balanceText.innerText = "Your Account Balance is : $:" + balance;

    amountInput.value = "";
});


debitBtn.addEventListener("click", function () {

    let amount = Number(amountInput.value);

    if (amountInput.value === "") {
        alert("Please enter a transaction amount.");
        return;
    }

    if (amount === 0) {
        alert("Transaction amount must be greater than 0.");
        return;
    }

    if (amount > balance) {
        alert("poor balance.");
        return;
    }

    balance -= amount;

    balanceText.innerText = "Your Account Balance is : $:" + balance;

    amountInput.value = "";
});
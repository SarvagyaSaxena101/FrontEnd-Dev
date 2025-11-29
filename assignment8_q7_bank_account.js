// Q7 - Banking Application with private field #balance
class BankAccount {
  #balance = 0;

  constructor(initial = 0) {
    if (initial < 0) throw new Error('Initial balance cannot be negative');
    this.#balance = initial;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Deposit must be positive');
    this.#balance += amount;
    console.log(`Deposited $${amount}. New balance: $${this.#balance}`);
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error('Withdraw amount must be positive');
    if (amount > this.#balance) throw new Error('Insufficient balance');
    this.#balance -= amount;
    console.log(`Withdrew $${amount}. New balance: $${this.#balance}`);
  }

  getBalance() {
    return this.#balance;
  }
}

// Demonstration
const account = new BankAccount(500);
try {
  account.deposit(300);
  account.withdraw(200);
  console.log('Balance after valid operations: $' + account.getBalance());

  // Invalid withdrawal
  account.withdraw(1000);
} catch (err) {
  console.error('Operation failed:', err.message);
}

// To run: node assignment8_q7_bank_account.js

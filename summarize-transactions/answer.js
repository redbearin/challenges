const summarizeTransactions = transactions => {
  const acctSum = new Map();
  for (const {account, deposit, withdrawal} of transactions) {
    const transaction = acctSum.get(account) ?? { totalDeposits: 0, totalWithdrawals: 0 };
    transaction.totalDeposits += deposit;
    transaction.totalWithdrawals += withdrawal;
    acctSum.set(account, transaction);
  }
  return [...acctSum];
};

const transactions = [
  { account: "Checking", deposit: 500, withdrawal: 100 },
  { account: "Savings", deposit: 300, withdrawal: 0 },
  { account: "Checking", deposit: 200, withdrawal: 75 },
  { account: "Business", deposit: 800, withdrawal: 250 },
  { account: "Savings", deposit: 150, withdrawal: 50 },
  { account: "Checking", deposit: 0, withdrawal: 25 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeTransactions(transactions));
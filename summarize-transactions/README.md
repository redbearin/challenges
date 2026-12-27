Problem statement
Write a function that calculates the total deposits and total withdrawals for each bank account.

Return a Map with account names as keys and objects containing totalDeposits and totalWithdrawals as values.
Function signature
const summarizeTransactions = transactions => {
  // Your implementation
};


Input and function call
const transactions = [
  { account: "Checking", deposit: 500, withdrawal: 100 },
  { account: "Savings", deposit: 300, withdrawal: 0 },
  { account: "Checking", deposit: 200, withdrawal: 75 },
  { account: "Business", deposit: 800, withdrawal: 250 },
  { account: "Savings", deposit: 150, withdrawal: 50 },
  { account: "Checking", deposit: 0, withdrawal: 25 }
];

console.log(summarizeTransactions(transactions));


Expected console output
Map(3) {
  'Checking' => { totalDeposits: 700, totalWithdrawals: 200 },
  'Savings' => { totalDeposits: 450, totalWithdrawals: 50 },
  'Business' => { totalDeposits: 800, totalWithdrawals: 250 }
}


Restrictions
- Use new Map(), for...of, .get(), and .set(). Using .has() is optional.
- Account names are case-sensitive strings.
- Deposits and withdrawals are nonnegative integers and are independent of each other.
- Include accounts with zero deposits and withdrawals.
- Preserve the order in which accounts first appear.
- Each Map value must be a new object containing exactly totalDeposits and totalWithdrawals.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
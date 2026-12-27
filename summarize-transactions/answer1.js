"use strict";

const assert = require("assert").strict;

const summarizeTransactions = transactions => {
  const acctSum = new Map();
  for (const {account, deposit, withdrawal} of transactions) {
    const transaction = acctSum.get(account) ?? { totalDeposits: 0, totalWithdrawals: 0 };
    transaction.totalDeposits += deposit;
    transaction.totalWithdrawals += withdrawal;
    acctSum.set(account, transaction);
  }
  return acctSum;
};

const transactions = [
  { account: "Checking", deposit: 500, withdrawal: 100 },
  { account: "Savings", deposit: 300, withdrawal: 0 },
  { account: "Checking", deposit: 200, withdrawal: 75 },
  { account: "Business", deposit: 800, withdrawal: 250 },
  { account: "Savings", deposit: 150, withdrawal: 50 },
  { account: "Checking", deposit: 0, withdrawal: 25 }
];

console.log(summarizeTransactions(transactions));

// Map(3) {
//   'Checking' => { totalDeposits: 700, totalWithdrawals: 200 },
//   'Savings' => { totalDeposits: 450, totalWithdrawals: 50 },
//   'Business' => { totalDeposits: 800, totalWithdrawals: 250 }
// }

// 1. Multiple accounts
assert.deepStrictEqual(
  summarizeTransactions([
    { account: "Checking", deposit: 500, withdrawal: 100 },
    { account: "Savings", deposit: 300, withdrawal: 0 },
    { account: "Checking", deposit: 200, withdrawal: 75 }
  ]),
  new Map([
    ["Checking", { totalDeposits: 700, totalWithdrawals: 175 }],
    ["Savings", { totalDeposits: 300, totalWithdrawals: 0 }]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeTransactions([]),
  new Map()
);

// 3. Single transaction
assert.deepStrictEqual(
  summarizeTransactions([
    { account: "Business", deposit: 800, withdrawal: 250 }
  ]),
  new Map([
    ["Business", { totalDeposits: 800, totalWithdrawals: 250 }]
  ])
);

// 4. Multiple transactions for one account
assert.deepStrictEqual(
  summarizeTransactions([
    { account: "Checking", deposit: 500, withdrawal: 100 },
    { account: "Checking", deposit: 200, withdrawal: 75 },
    { account: "Checking", deposit: 0, withdrawal: 25 }
  ]),
  new Map([
    ["Checking", { totalDeposits: 700, totalWithdrawals: 200 }]
  ])
);

// 5. Zero deposits and withdrawals
assert.deepStrictEqual(
  summarizeTransactions([
    { account: "Checking", deposit: 0, withdrawal: 0 },
    { account: "Savings", deposit: 300, withdrawal: 0 },
    { account: "Savings", deposit: 0, withdrawal: 0 }
  ]),
  new Map([
    ["Checking", { totalDeposits: 0, totalWithdrawals: 0 }],
    ["Savings", { totalDeposits: 300, totalWithdrawals: 0 }]
  ])
);

// 6. Case sensitivity
assert.deepStrictEqual(
  summarizeTransactions([
    { account: "Checking", deposit: 500, withdrawal: 100 },
    { account: "checking", deposit: 200, withdrawal: 50 }
  ]),
  new Map([
    ["Checking", { totalDeposits: 500, totalWithdrawals: 100 }],
    ["checking", { totalDeposits: 200, totalWithdrawals: 50 }]
  ])
);

// 7. Insertion order
assert.deepStrictEqual(
  [...summarizeTransactions([
    { account: "Business", deposit: 800, withdrawal: 250 },
    { account: "Savings", deposit: 300, withdrawal: 50 },
    { account: "Checking", deposit: 500, withdrawal: 100 },
    { account: "Business", deposit: 200, withdrawal: 50 }
  ])],
  [
    ["Business", { totalDeposits: 1000, totalWithdrawals: 300 }],
    ["Savings", { totalDeposits: 300, totalWithdrawals: 50 }],
    ["Checking", { totalDeposits: 500, totalWithdrawals: 100 }]
  ]
);

// 8. Original data unchanged
const testTransactions = [
  { account: "Checking", deposit: 500, withdrawal: 100 },
  { account: "Checking", deposit: 200, withdrawal: 75 },
  { account: "Savings", deposit: 300, withdrawal: 0 }
];

const original = structuredClone(testTransactions);

summarizeTransactions(testTransactions);

assert.deepStrictEqual(testTransactions, original);

// 9. New Map and new objects on every call
const result1 = summarizeTransactions(testTransactions);
const result2 = summarizeTransactions(testTransactions);

assert.notStrictEqual(result1, result2);
assert.notStrictEqual(result1.get("Checking"), result2.get("Checking"));
assert.notStrictEqual(result1.get("Savings"), result2.get("Savings"));

// 10. Independent objects for each account
assert.notStrictEqual(
  result1.get("Checking"),
  result1.get("Savings")
);

// 11. Withdrawals exceed deposits
assert.deepStrictEqual(
  summarizeTransactions([
    { account: "Checking", deposit: 100, withdrawal: 250 },
    { account: "Checking", deposit: 50, withdrawal: 100 }
  ]),
  new Map([
    ["Checking", { totalDeposits: 150, totalWithdrawals: 350 }]
  ])
);

console.log("All 11 tests passed!");
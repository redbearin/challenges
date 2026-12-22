"use strict";

const assert = require("assert").strict;

const summarizeExpenses = expenses => {
  const expenseSum = new Map();
  for (const {category, amount} of expenses) {
    const expense = expenseSum.get(category) ?? {totalAmount: 0, expenseCount: 0};
    expense.totalAmount += amount;
    expense.expenseCount += 1;
    expenseSum.set(category, expense);
  }
  return expenseSum;
};

const expenses = [
  { category: "Travel", amount: 150 },
  { category: "Meals", amount: 40 },
  { category: "Travel", amount: 200 },
  { category: "Supplies", amount: 75 },
  { category: "Meals", amount: 60 },
  { category: "Travel", amount: 100 }
];

console.log(summarizeExpenses(expenses));

// 1. Multiple categories
assert.deepStrictEqual(
  summarizeExpenses([
    { category: "Travel", amount: 150 },
    { category: "Meals", amount: 40 },
    { category: "Travel", amount: 200 }
  ]),
  new Map([
    ["Travel", { totalAmount: 350, expenseCount: 2 }],
    ["Meals", { totalAmount: 40, expenseCount: 1 }]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeExpenses([]),
  new Map()
);

// 3. Single expense
assert.deepStrictEqual(
  summarizeExpenses([
    { category: "Supplies", amount: 75 }
  ]),
  new Map([
    ["Supplies", { totalAmount: 75, expenseCount: 1 }]
  ])
);

// 4. Multiple expenses in one category
assert.deepStrictEqual(
  summarizeExpenses([
    { category: "Travel", amount: 150 },
    { category: "Travel", amount: 200 },
    { category: "Travel", amount: 100 }
  ]),
  new Map([
    ["Travel", { totalAmount: 450, expenseCount: 3 }]
  ])
);

// 5. Zero amounts
assert.deepStrictEqual(
  summarizeExpenses([
    { category: "Travel", amount: 0 },
    { category: "Meals", amount: 40 },
    { category: "Meals", amount: 0 }
  ]),
  new Map([
    ["Travel", { totalAmount: 0, expenseCount: 1 }],
    ["Meals", { totalAmount: 40, expenseCount: 2 }]
  ])
);

// 6. Case sensitivity
assert.deepStrictEqual(
  summarizeExpenses([
    { category: "Travel", amount: 150 },
    { category: "travel", amount: 100 }
  ]),
  new Map([
    ["Travel", { totalAmount: 150, expenseCount: 1 }],
    ["travel", { totalAmount: 100, expenseCount: 1 }]
  ])
);

// 7. Insertion order
assert.deepStrictEqual(
  [...summarizeExpenses([
    { category: "Supplies", amount: 75 },
    { category: "Meals", amount: 40 },
    { category: "Travel", amount: 150 },
    { category: "Supplies", amount: 25 }
  ])],
  [
    ["Supplies", { totalAmount: 100, expenseCount: 2 }],
    ["Meals", { totalAmount: 40, expenseCount: 1 }],
    ["Travel", { totalAmount: 150, expenseCount: 1 }]
  ]
);

// 8. Original data unchanged
const testExpenses = [
  { category: "Travel", amount: 150 },
  { category: "Travel", amount: 200 },
  { category: "Meals", amount: 40 }
];

const original = structuredClone(testExpenses);

summarizeExpenses(testExpenses);

assert.deepStrictEqual(testExpenses, original);

// 9. New Map and new objects on every call
const result1 = summarizeExpenses(testExpenses);
const result2 = summarizeExpenses(testExpenses);

assert.notStrictEqual(result1, result2);
assert.notStrictEqual(result1.get("Travel"), result2.get("Travel"));
assert.notStrictEqual(result1.get("Meals"), result2.get("Meals"));

// 10. Independent objects for each category
assert.notStrictEqual(
  result1.get("Travel"),
  result1.get("Meals")
);

console.log("All 10 tests passed!");
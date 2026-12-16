"use strict";

const assert = require("assert").strict;

const summarizeLaborCosts = entries => {
  const ttlDeptSales = new Map();
  for (const entry of entries) {
    if (ttlDeptSales.has(entry.department)) {
      ttlDeptSales.set(entry.department, ttlDeptSales.get(entry.department) + entry.hours * entry.hourlyRate);
    }
    else {
      ttlDeptSales.set(entry.department, entry.hours * entry.hourlyRate);
    }
  }
  return ttlDeptSales;
};

const entries = [
  { department: "Sales", hours: 8, hourlyRate: 25 },
  { department: "IT", hours: 6, hourlyRate: 40 },
  { department: "Sales", hours: 5, hourlyRate: 30 },
  { department: "HR", hours: 7, hourlyRate: 20 },
  { department: "IT", hours: 4, hourlyRate: 45 },
  { department: "Sales", hours: 3, hourlyRate: 25 }
];

console.log(summarizeLaborCosts(entries));

// 1. Multiple departments
assert.deepStrictEqual(
  summarizeLaborCosts([
    { department: "Sales", hours: 8, hourlyRate: 25 },
    { department: "IT", hours: 6, hourlyRate: 40 },
    { department: "Sales", hours: 4, hourlyRate: 25 }
  ]),
  new Map([
    ["Sales", 300],
    ["IT", 240]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeLaborCosts([]),
  new Map()
);

// 3. Single entry
assert.deepStrictEqual(
  summarizeLaborCosts([
    { department: "HR", hours: 5, hourlyRate: 20 }
  ]),
  new Map([["HR", 100]])
);

// 4. Varying hourly rates
assert.deepStrictEqual(
  summarizeLaborCosts([
    { department: "IT", hours: 4, hourlyRate: 40 },
    { department: "IT", hours: 6, hourlyRate: 50 },
    { department: "IT", hours: 2, hourlyRate: 45 }
  ]),
  new Map([["IT", 550]])
);

// 5. Zero labor costs
assert.deepStrictEqual(
  summarizeLaborCosts([
    { department: "Sales", hours: 0, hourlyRate: 25 },
    { department: "IT", hours: 8, hourlyRate: 0 },
    { department: "HR", hours: 5, hourlyRate: 20 },
    { department: "HR", hours: 0, hourlyRate: 30 }
  ]),
  new Map([
    ["Sales", 0],
    ["IT", 0],
    ["HR", 100]
  ])
);

// 6. Case sensitivity
assert.deepStrictEqual(
  summarizeLaborCosts([
    { department: "Sales", hours: 4, hourlyRate: 25 },
    { department: "sales", hours: 2, hourlyRate: 30 }
  ]),
  new Map([
    ["Sales", 100],
    ["sales", 60]
  ])
);

// 7. Insertion order
assert.deepStrictEqual(
  [...summarizeLaborCosts([
    { department: "HR", hours: 5, hourlyRate: 20 },
    { department: "IT", hours: 4, hourlyRate: 40 },
    { department: "Sales", hours: 6, hourlyRate: 25 },
    { department: "HR", hours: 2, hourlyRate: 30 }
  ])],
  [
    ["HR", 160],
    ["IT", 160],
    ["Sales", 150]
  ]
);

// 8. Original data unchanged
const testEntries = [
  { department: "Sales", hours: 8, hourlyRate: 25 },
  { department: "Sales", hours: 5, hourlyRate: 30 }
];

const original = structuredClone(testEntries);

summarizeLaborCosts(testEntries);

assert.deepStrictEqual(testEntries, original);

// 9. New Map on every call
assert.notStrictEqual(
  summarizeLaborCosts(testEntries),
  summarizeLaborCosts(testEntries)
);

console.log("All 9 tests passed!");
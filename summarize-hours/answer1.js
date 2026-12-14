"use strict";

const assert = require("assert").strict;

const summarizeHours = entries => {
  const ttlHours = new Map();
  for (const entry of entries) {
    if (ttlHours.has(entry.employee)) {
      ttlHours.set(entry.employee, ttlHours.get(entry.employee) + entry.hours);
    }
    else {
      ttlHours.set(entry.employee, entry.hours);
    }
  }
  return ttlHours;
};

const entries = [
  { employee: "Alice", hours: 8 },
  { employee: "Bob", hours: 6 },
  { employee: "Alice", hours: 7 },
  { employee: "Charlie", hours: 4 },
  { employee: "Bob", hours: 8 },
  { employee: "Alice", hours: 5 }
];

console.log(summarizeHours(entries));

// 1. Multiple employees and time entries
assert.deepStrictEqual(
  summarizeHours([
    { employee: "Alice", hours: 8 },
    { employee: "Bob", hours: 6 },
    { employee: "Alice", hours: 7 }
  ]),
  new Map([
    ["Alice", 15],
    ["Bob", 6]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeHours([]),
  new Map()
);

// 3. Single employee with multiple entries
assert.deepStrictEqual(
  summarizeHours([
    { employee: "Alice", hours: 8 },
    { employee: "Alice", hours: 7 },
    { employee: "Alice", hours: 5 }
  ]),
  new Map([["Alice", 20]])
);

// 4. Zero hours
assert.deepStrictEqual(
  summarizeHours([
    { employee: "Alice", hours: 0 },
    { employee: "Bob", hours: 8 },
    { employee: "Bob", hours: 0 }
  ]),
  new Map([
    ["Alice", 0],
    ["Bob", 8]
  ])
);

// 5. Case sensitivity
assert.deepStrictEqual(
  summarizeHours([
    { employee: "Alice", hours: 8 },
    { employee: "alice", hours: 4 }
  ]),
  new Map([
    ["Alice", 8],
    ["alice", 4]
  ])
);

// 6. Insertion order
assert.deepStrictEqual(
  [...summarizeHours([
    { employee: "Charlie", hours: 4 },
    { employee: "Bob", hours: 6 },
    { employee: "Alice", hours: 8 },
    { employee: "Charlie", hours: 3 }
  ])],
  [
    ["Charlie", 7],
    ["Bob", 6],
    ["Alice", 8]
  ]
);

// 7. Original data unchanged
const testEntries = [
  { employee: "Alice", hours: 8 },
  { employee: "Alice", hours: 7 }
];

const original = structuredClone(testEntries);

summarizeHours(testEntries);

assert.deepStrictEqual(testEntries, original);

// 8. New Map on every call
assert.notStrictEqual(
  summarizeHours(testEntries),
  summarizeHours(testEntries)
);

console.log("All 8 tests passed!");
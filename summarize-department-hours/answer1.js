"use strict";

const assert = require("assert").strict;

const summarizeDepartmentHours = entries => {
  const summary = new Map();
  for (const {department, hours} of entries) {
    const entry = summary.get(department) || {totalHours: 0, entryCount: 0};
    entry.totalHours += hours;
    entry.entryCount += 1;
    summary.set(department, entry);
  }
  return summary;
};

const entries = [
  { department: "Sales", hours: 8 },
  { department: "IT", hours: 6 },
  { department: "Sales", hours: 5 },
  { department: "HR", hours: 7 },
  { department: "IT", hours: 4 },
  { department: "Sales", hours: 3 }
];

console.log(summarizeDepartmentHours(entries));

// 1. Multiple departments
assert.deepStrictEqual(
  summarizeDepartmentHours([
    { department: "Sales", hours: 8 },
    { department: "IT", hours: 6 },
    { department: "Sales", hours: 5 }
  ]),
  new Map([
    ["Sales", { totalHours: 13, entryCount: 2 }],
    ["IT", { totalHours: 6, entryCount: 1 }]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeDepartmentHours([]),
  new Map()
);

// 3. Single entry
assert.deepStrictEqual(
  summarizeDepartmentHours([
    { department: "HR", hours: 7 }
  ]),
  new Map([
    ["HR", { totalHours: 7, entryCount: 1 }]
  ])
);

// 4. Multiple entries for one department
assert.deepStrictEqual(
  summarizeDepartmentHours([
    { department: "Sales", hours: 8 },
    { department: "Sales", hours: 5 },
    { department: "Sales", hours: 3 }
  ]),
  new Map([
    ["Sales", { totalHours: 16, entryCount: 3 }]
  ])
);

// 5. Zero hours
assert.deepStrictEqual(
  summarizeDepartmentHours([
    { department: "Sales", hours: 0 },
    { department: "IT", hours: 6 },
    { department: "IT", hours: 0 }
  ]),
  new Map([
    ["Sales", { totalHours: 0, entryCount: 1 }],
    ["IT", { totalHours: 6, entryCount: 2 }]
  ])
);

// 6. Case sensitivity
assert.deepStrictEqual(
  summarizeDepartmentHours([
    { department: "Sales", hours: 8 },
    { department: "sales", hours: 5 }
  ]),
  new Map([
    ["Sales", { totalHours: 8, entryCount: 1 }],
    ["sales", { totalHours: 5, entryCount: 1 }]
  ])
);

// 7. Insertion order
assert.deepStrictEqual(
  [...summarizeDepartmentHours([
    { department: "HR", hours: 7 },
    { department: "IT", hours: 6 },
    { department: "Sales", hours: 8 },
    { department: "HR", hours: 3 }
  ])],
  [
    ["HR", { totalHours: 10, entryCount: 2 }],
    ["IT", { totalHours: 6, entryCount: 1 }],
    ["Sales", { totalHours: 8, entryCount: 1 }]
  ]
);

// 8. Original data unchanged
const testEntries = [
  { department: "Sales", hours: 8 },
  { department: "Sales", hours: 5 },
  { department: "IT", hours: 6 }
];

const original = structuredClone(testEntries);

summarizeDepartmentHours(testEntries);

assert.deepStrictEqual(testEntries, original);

// 9. New Map and new objects on every call
const result1 = summarizeDepartmentHours(testEntries);
const result2 = summarizeDepartmentHours(testEntries);

assert.notStrictEqual(result1, result2);
assert.notStrictEqual(result1.get("Sales"), result2.get("Sales"));
assert.notStrictEqual(result1.get("IT"), result2.get("IT"));

// 10. Independent objects for each department
assert.notStrictEqual(
  result1.get("Sales"),
  result1.get("IT")
);

console.log("All 10 tests passed!");
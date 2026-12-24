"use strict";

const assert = require("assert").strict;

const summarizeProduction = records => {
  const factorySum = new Map();
  for (const {factory, produced, defective} of records) {
    const record = factorySum.get(factory) ?? {totalProduced: 0, totalDefective: 0 };
    record.totalProduced += produced;
    record.totalDefective += defective;
    factorySum.set(factory, record)
  }
  return factorySum;
};

const records = [
  { factory: "North", produced: 100, defective: 3 },
  { factory: "South", produced: 150, defective: 5 },
  { factory: "North", produced: 200, defective: 4 },
  { factory: "West", produced: 120, defective: 2 },
  { factory: "South", produced: 80, defective: 1 },
  { factory: "North", produced: 50, defective: 0 }
];

console.log(summarizeProduction(records));

// 1. Multiple factories
assert.deepStrictEqual(
  summarizeProduction([
    { factory: "North", produced: 100, defective: 3 },
    { factory: "South", produced: 150, defective: 5 },
    { factory: "North", produced: 200, defective: 4 }
  ]),
  new Map([
    ["North", { totalProduced: 300, totalDefective: 7 }],
    ["South", { totalProduced: 150, totalDefective: 5 }]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeProduction([]),
  new Map()
);

// 3. Single record
assert.deepStrictEqual(
  summarizeProduction([
    { factory: "West", produced: 120, defective: 2 }
  ]),
  new Map([
    ["West", { totalProduced: 120, totalDefective: 2 }]
  ])
);

// 4. Multiple records for one factory
assert.deepStrictEqual(
  summarizeProduction([
    { factory: "North", produced: 100, defective: 3 },
    { factory: "North", produced: 200, defective: 4 },
    { factory: "North", produced: 50, defective: 0 }
  ]),
  new Map([
    ["North", { totalProduced: 350, totalDefective: 7 }]
  ])
);

// 5. Zero production and zero defects
assert.deepStrictEqual(
  summarizeProduction([
    { factory: "North", produced: 0, defective: 0 },
    { factory: "South", produced: 100, defective: 0 },
    { factory: "South", produced: 0, defective: 0 }
  ]),
  new Map([
    ["North", { totalProduced: 0, totalDefective: 0 }],
    ["South", { totalProduced: 100, totalDefective: 0 }]
  ])
);

// 6. Case sensitivity
assert.deepStrictEqual(
  summarizeProduction([
    { factory: "North", produced: 100, defective: 3 },
    { factory: "north", produced: 50, defective: 1 }
  ]),
  new Map([
    ["North", { totalProduced: 100, totalDefective: 3 }],
    ["north", { totalProduced: 50, totalDefective: 1 }]
  ])
);

// 7. Insertion order
assert.deepStrictEqual(
  [...summarizeProduction([
    { factory: "West", produced: 120, defective: 2 },
    { factory: "South", produced: 150, defective: 5 },
    { factory: "North", produced: 100, defective: 3 },
    { factory: "West", produced: 80, defective: 1 }
  ])],
  [
    ["West", { totalProduced: 200, totalDefective: 3 }],
    ["South", { totalProduced: 150, totalDefective: 5 }],
    ["North", { totalProduced: 100, totalDefective: 3 }]
  ]
);

// 8. Original data unchanged
const testRecords = [
  { factory: "North", produced: 100, defective: 3 },
  { factory: "North", produced: 200, defective: 4 },
  { factory: "South", produced: 150, defective: 5 }
];

const original = structuredClone(testRecords);

summarizeProduction(testRecords);

assert.deepStrictEqual(testRecords, original);

// 9. New Map and new objects on every call
const result1 = summarizeProduction(testRecords);
const result2 = summarizeProduction(testRecords);

assert.notStrictEqual(result1, result2);
assert.notStrictEqual(result1.get("North"), result2.get("North"));
assert.notStrictEqual(result1.get("South"), result2.get("South"));

// 10. Independent objects for each factory
assert.notStrictEqual(
  result1.get("North"),
  result1.get("South")
);

// 11. All produced units are defective
assert.deepStrictEqual(
  summarizeProduction([
    { factory: "North", produced: 50, defective: 50 }
  ]),
  new Map([
    ["North", { totalProduced: 50, totalDefective: 50 }]
  ])
);

console.log("All 11 tests passed!");
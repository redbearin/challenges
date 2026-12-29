"use strict";

const assert = require("assert").strict;

const summarizeDeliveries = deliveries => {
  const delSum = new Map();
  for (const {driver, packages, miles} of deliveries) {
    const delivery = delSum.get(driver) ?? { totalPackages: 0, totalMiles: 0 };
    delivery.totalPackages += packages;
    delivery.totalMiles += miles;
    delSum.set(driver, delivery);
  }
  return delSum;
};

const deliveries = [
  { driver: "Alice", packages: 10, miles: 25 },
  { driver: "Bob", packages: 8, miles: 20 },
  { driver: "Alice", packages: 5, miles: 15 },
  { driver: "Charlie", packages: 12, miles: 30 },
  { driver: "Bob", packages: 7, miles: 18 }
];

console.log(summarizeDeliveries(deliveries));

// 1. Multiple drivers
assert.deepStrictEqual(
  summarizeDeliveries([
    { driver: "Alice", packages: 10, miles: 25 },
    { driver: "Bob", packages: 8, miles: 20 },
    { driver: "Alice", packages: 5, miles: 15 }
  ]),
  new Map([
    ["Alice", { totalPackages: 15, totalMiles: 40 }],
    ["Bob", { totalPackages: 8, totalMiles: 20 }]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeDeliveries([]),
  new Map()
);

// 3. Single delivery
assert.deepStrictEqual(
  summarizeDeliveries([
    { driver: "Charlie", packages: 12, miles: 30 }
  ]),
  new Map([
    ["Charlie", { totalPackages: 12, totalMiles: 30 }]
  ])
);

// 4. Zero values
assert.deepStrictEqual(
  summarizeDeliveries([
    { driver: "Alice", packages: 0, miles: 0 },
    { driver: "Bob", packages: 0, miles: 10 }
  ]),
  new Map([
    ["Alice", { totalPackages: 0, totalMiles: 0 }],
    ["Bob", { totalPackages: 0, totalMiles: 10 }]
  ])
);

// 5. Case sensitivity
assert.deepStrictEqual(
  summarizeDeliveries([
    { driver: "Alice", packages: 10, miles: 25 },
    { driver: "alice", packages: 5, miles: 15 }
  ]),
  new Map([
    ["Alice", { totalPackages: 10, totalMiles: 25 }],
    ["alice", { totalPackages: 5, totalMiles: 15 }]
  ])
);

// 6. Insertion order
assert.deepStrictEqual(
  [...summarizeDeliveries([
    { driver: "Charlie", packages: 12, miles: 30 },
    { driver: "Bob", packages: 8, miles: 20 },
    { driver: "Alice", packages: 10, miles: 25 }
  ]).keys()],
  ["Charlie", "Bob", "Alice"]
);

// 7. Original data unchanged
const testDeliveries = [
  { driver: "Alice", packages: 10, miles: 25 },
  { driver: "Bob", packages: 8, miles: 20 }
];

const original = structuredClone(testDeliveries);

summarizeDeliveries(testDeliveries);

assert.deepStrictEqual(testDeliveries, original);

// 8. Independent Maps and objects
const result1 = summarizeDeliveries(testDeliveries);
const result2 = summarizeDeliveries(testDeliveries);

assert.notStrictEqual(result1, result2);
assert.notStrictEqual(result1.get("Alice"), result2.get("Alice"));
assert.notStrictEqual(result1.get("Bob"), result2.get("Bob"));
assert.notStrictEqual(result1.get("Alice"), result1.get("Bob"));

console.log("All 8 tests passed!");
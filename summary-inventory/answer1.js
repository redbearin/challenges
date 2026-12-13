"use strict";

const assert = require("assert").strict;

const summarizeInventory = shipments => {
  const totals = new Map();
  for (const shipment of shipments) {
    if (totals.has(shipment.product)) {
      totals.set(shipment.product, totals.get(shipment.product) + shipment.quantity);
    }
    else {
      totals.set(shipment.product, shipment.quantity);     
    }
  }
  return totals;
};

const shipments = [
  { product: "Apples", quantity: 10 },
  { product: "Oranges", quantity: 20 },
  { product: "Apples", quantity: 5 },
  { product: "Bananas", quantity: 8 },
  { product: "Oranges", quantity: 7 },
  { product: "Apples", quantity: 3 }
];

// 1. Multiple shipments
assert.deepStrictEqual(
  summarizeInventory([
    { product: "Apples", quantity: 10 },
    { product: "Oranges", quantity: 20 },
    { product: "Apples", quantity: 5 }
  ]),
  new Map([
    ["Apples", 15],
    ["Oranges", 20]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeInventory([]),
  new Map()
);

// 3. Single product
assert.deepStrictEqual(
  summarizeInventory([
    { product: "Apples", quantity: 10 },
    { product: "Apples", quantity: 5 },
    { product: "Apples", quantity: 3 }
  ]),
  new Map([["Apples", 18]])
);

// 4. Zero quantity
assert.deepStrictEqual(
  summarizeInventory([
    { product: "Apples", quantity: 0 },
    { product: "Oranges", quantity: 5 },
    { product: "Oranges", quantity: 0 }
  ]),
  new Map([
    ["Apples", 0],
    ["Oranges", 5]
  ])
);

// 5. Case sensitivity
assert.deepStrictEqual(
  summarizeInventory([
    { product: "Apples", quantity: 10 },
    { product: "apples", quantity: 5 }
  ]),
  new Map([
    ["Apples", 10],
    ["apples", 5]
  ])
);

// 6. Insertion order
assert.deepStrictEqual(
  [...summarizeInventory([
    { product: "Bananas", quantity: 8 },
    { product: "Apples", quantity: 10 },
    { product: "Oranges", quantity: 5 },
    { product: "Bananas", quantity: 2 }
  ])],
  [
    ["Bananas", 10],
    ["Apples", 10],
    ["Oranges", 5]
  ]
);

// 7. Original data unchanged
const testShipments = [
  { product: "Apples", quantity: 10 },
  { product: "Apples", quantity: 5 }
];

const original = structuredClone(testShipments);

summarizeInventory(testShipments);

assert.deepStrictEqual(testShipments, original);

// 8. New Map on every call
assert.notStrictEqual(
  summarizeInventory(testShipments),
  summarizeInventory(testShipments)
);

console.log("All 8 tests passed!");
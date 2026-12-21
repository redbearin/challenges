"use strict";

const assert = require("assert").strict;

const summarizeShipments = shipments => {
  const shipmentSummary = new Map();
  for (const {product, quantity} of shipments) {
    const shipment = shipmentSummary.get(product) ?? {totalQuantity: 0, shipmentCount: 0};
    shipment.totalQuantity += quantity;
    shipment.shipmentCount += 1;
    shipmentSummary.set(product, shipment);
  }
  return shipmentSummary;
};

const shipments = [
  { product: "Apples", quantity: 10 },
  { product: "Oranges", quantity: 20 },
  { product: "Apples", quantity: 5 },
  { product: "Bananas", quantity: 8 },
  { product: "Oranges", quantity: 7 },
  { product: "Apples", quantity: 3 }
];

console.log(summarizeShipments(shipments));

// 1. Multiple products
assert.deepStrictEqual(
  summarizeShipments([
    { product: "Apples", quantity: 10 },
    { product: "Oranges", quantity: 20 },
    { product: "Apples", quantity: 5 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 15, shipmentCount: 2 }],
    ["Oranges", { totalQuantity: 20, shipmentCount: 1 }]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeShipments([]),
  new Map()
);

// 3. Single shipment
assert.deepStrictEqual(
  summarizeShipments([
    { product: "Bananas", quantity: 8 }
  ]),
  new Map([
    ["Bananas", { totalQuantity: 8, shipmentCount: 1 }]
  ])
);

// 4. Multiple shipments of one product
assert.deepStrictEqual(
  summarizeShipments([
    { product: "Apples", quantity: 10 },
    { product: "Apples", quantity: 5 },
    { product: "Apples", quantity: 3 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 18, shipmentCount: 3 }]
  ])
);

// 5. Zero quantities
assert.deepStrictEqual(
  summarizeShipments([
    { product: "Apples", quantity: 0 },
    { product: "Oranges", quantity: 10 },
    { product: "Oranges", quantity: 0 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 0, shipmentCount: 1 }],
    ["Oranges", { totalQuantity: 10, shipmentCount: 2 }]
  ])
);

// 6. Case sensitivity
assert.deepStrictEqual(
  summarizeShipments([
    { product: "Apples", quantity: 10 },
    { product: "apples", quantity: 5 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 10, shipmentCount: 1 }],
    ["apples", { totalQuantity: 5, shipmentCount: 1 }]
  ])
);

// 7. Insertion order
assert.deepStrictEqual(
  [...summarizeShipments([
    { product: "Bananas", quantity: 8 },
    { product: "Oranges", quantity: 12 },
    { product: "Apples", quantity: 10 },
    { product: "Bananas", quantity: 4 }
  ])],
  [
    ["Bananas", { totalQuantity: 12, shipmentCount: 2 }],
    ["Oranges", { totalQuantity: 12, shipmentCount: 1 }],
    ["Apples", { totalQuantity: 10, shipmentCount: 1 }]
  ]
);

// 8. Original data unchanged
const testShipments = [
  { product: "Apples", quantity: 10 },
  { product: "Apples", quantity: 5 },
  { product: "Oranges", quantity: 20 }
];

const original = structuredClone(testShipments);

summarizeShipments(testShipments);

assert.deepStrictEqual(testShipments, original);

// 9. New Map and new objects on every call
const result1 = summarizeShipments(testShipments);
const result2 = summarizeShipments(testShipments);

assert.notStrictEqual(result1, result2);
assert.notStrictEqual(result1.get("Apples"), result2.get("Apples"));
assert.notStrictEqual(result1.get("Oranges"), result2.get("Oranges"));

// 10. Independent objects for each product
assert.notStrictEqual(
  result1.get("Apples"),
  result1.get("Oranges")
);

console.log("All 10 tests passed!");
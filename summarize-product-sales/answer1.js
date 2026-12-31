"use strict";

const assert = require("assert").strict;

const summarizeProductSales = sales => {
  const productTotals = new Map();
  for (const {product, quantity, unitPrice} of sales) {
    const sale = productTotals.get(product) ?? { totalQuantity: 0, totalRevenue: 0, saleCount: 0};
    sale.saleCount += 1;
    sale.totalQuantity += quantity;
    sale.totalRevenue += quantity * unitPrice;
    productTotals.set(product, sale);
  }
  return productTotals;
}

const sales = [
  { product: "Apples", quantity: 10, unitPrice: 2 },
  { product: "Oranges", quantity: 5, unitPrice: 3 },
  { product: "Apples", quantity: 6, unitPrice: 3 },
  { product: "Bananas", quantity: 8, unitPrice: 2 },
  { product: "Oranges", quantity: 8, unitPrice: 3 },
  { product: "Apples", quantity: 4, unitPrice: 2 }
];

console.log(summarizeProductSales(sales));

// 1. Multiple products
assert.deepStrictEqual(
  summarizeProductSales([
    { product: "Apples", quantity: 10, unitPrice: 2 },
    { product: "Oranges", quantity: 5, unitPrice: 3 },
    { product: "Apples", quantity: 6, unitPrice: 3 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 16, totalRevenue: 38, saleCount: 2 }],
    ["Oranges", { totalQuantity: 5, totalRevenue: 15, saleCount: 1 }]
  ])
);

// 2. Empty input
assert.deepStrictEqual(
  summarizeProductSales([]),
  new Map()
);

// 3. Single sale
assert.deepStrictEqual(
  summarizeProductSales([
    { product: "Bananas", quantity: 8, unitPrice: 2 }
  ]),
  new Map([
    ["Bananas", { totalQuantity: 8, totalRevenue: 16, saleCount: 1 }]
  ])
);

// 4. Varying unit prices
assert.deepStrictEqual(
  summarizeProductSales([
    { product: "Apples", quantity: 10, unitPrice: 2 },
    { product: "Apples", quantity: 5, unitPrice: 4 },
    { product: "Apples", quantity: 3, unitPrice: 6 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 18, totalRevenue: 58, saleCount: 3 }]
  ])
);

// 5. Zero quantity and zero unit price
assert.deepStrictEqual(
  summarizeProductSales([
    { product: "Apples", quantity: 0, unitPrice: 5 },
    { product: "Apples", quantity: 10, unitPrice: 0 },
    { product: "Oranges", quantity: 4, unitPrice: 3 },
    { product: "Bananas", quantity: 0, unitPrice: 0 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 10, totalRevenue: 0, saleCount: 2 }],
    ["Oranges", { totalQuantity: 4, totalRevenue: 12, saleCount: 1 }],
    ["Bananas", { totalQuantity: 0, totalRevenue: 0, saleCount: 1 }]
  ])
);

// 6. Case sensitivity
assert.deepStrictEqual(
  summarizeProductSales([
    { product: "Apples", quantity: 10, unitPrice: 2 },
    { product: "apples", quantity: 5, unitPrice: 3 }
  ]),
  new Map([
    ["Apples", { totalQuantity: 10, totalRevenue: 20, saleCount: 1 }],
    ["apples", { totalQuantity: 5, totalRevenue: 15, saleCount: 1 }]
  ])
);

// 7. Insertion order
assert.deepStrictEqual(
  [...summarizeProductSales([
    { product: "Bananas", quantity: 8, unitPrice: 2 },
    { product: "Oranges", quantity: 5, unitPrice: 3 },
    { product: "Apples", quantity: 10, unitPrice: 2 },
    { product: "Bananas", quantity: 4, unitPrice: 3 }
  ])],
  [
    ["Bananas", { totalQuantity: 12, totalRevenue: 28, saleCount: 2 }],
    ["Oranges", { totalQuantity: 5, totalRevenue: 15, saleCount: 1 }],
    ["Apples", { totalQuantity: 10, totalRevenue: 20, saleCount: 1 }]
  ]
);

// 8. Original data unchanged
const testSales = [
  { product: "Apples", quantity: 10, unitPrice: 2 },
  { product: "Apples", quantity: 6, unitPrice: 3 },
  { product: "Oranges", quantity: 5, unitPrice: 3 }
];

const original = structuredClone(testSales);

summarizeProductSales(testSales);

assert.deepStrictEqual(testSales, original);

// 9. Independent Maps and objects
const result1 = summarizeProductSales(testSales);
const result2 = summarizeProductSales(testSales);

assert.notStrictEqual(result1, result2);
assert.notStrictEqual(result1.get("Apples"), result2.get("Apples"));
assert.notStrictEqual(result1.get("Oranges"), result2.get("Oranges"));
assert.notStrictEqual(result1.get("Apples"), result1.get("Oranges"));

// 10. Independent empty Maps
assert.notStrictEqual(
  summarizeProductSales([]),
  summarizeProductSales([])
);

console.log("All 10 tests passed!");
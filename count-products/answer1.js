"use strict";

const assert = require("assert").strict;

const countProducts = (products) => {
  const updatedProducts = new Map();
  for (const product of products) {
    if (updatedProducts.has(product)) {
      updatedProducts.set(product, updatedProducts.get(product) + 1)
    }
    else {
      updatedProducts.set(product, 1);
    }
  }
  return updatedProducts;
};

const products = [
  "Apples",
  "Oranges",
  "Apples",
  "Bananas",
  "Oranges",
  "Apples"
];

// 1. Multiple products with repeated occurrences
assert.deepStrictEqual(
  countProducts([
    "Apples",
    "Oranges",
    "Apples",
    "Bananas",
    "Oranges",
    "Apples"
  ]),
  new Map([
    ["Apples", 3],
    ["Oranges", 2],
    ["Bananas", 1]
  ])
);

console.log("Test 1 passed!");

// 2. Empty array
assert.deepStrictEqual(
  countProducts([]),
  new Map()
);

console.log("Test 2 passed!");

// 3. All products are the same
assert.deepStrictEqual(
  countProducts(["Apples", "Apples", "Apples"]),
  new Map([
    ["Apples", 3]
  ])
);

console.log("Test 3 passed!");

// 4. All products are different
assert.deepStrictEqual(
  countProducts(["Apples", "Oranges", "Bananas"]),
  new Map([
    ["Apples", 1],
    ["Oranges", 1],
    ["Bananas", 1]
  ])
);

console.log("Test 4 passed!");

// 5. Case sensitivity
assert.deepStrictEqual(
  countProducts(["Apples", "apples", "Apples"]),
  new Map([
    ["Apples", 2],
    ["apples", 1]
  ])
);

console.log("Test 5 passed!");

// 6. Insertion order
assert.deepStrictEqual(
  [...countProducts(["B", "A", "B", "C"]).keys()],
  ["B", "A", "C"]
);

console.log("Test 6 passed!");

// 7. Original array remains unchanged
const testProducts = ["Apples", "Oranges", "Apples"];
const original = [...testProducts];

countProducts(testProducts);

assert.deepStrictEqual(testProducts, original);

console.log("Test 7 passed!");

// 8. Each call returns a new Map
assert.notStrictEqual(
  countProducts(testProducts),
  countProducts(testProducts)
);

console.log("Test 8 passed!");

console.log("\nAll 8 tests passed!");
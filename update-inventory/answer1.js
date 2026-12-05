"use strict";

const assert = require("assert").strict;

const updateInventory = (inventory, product, quantity) => {
  if (inventory.has(product)) {
    inventory.set(product,inventory.get(product) + quantity);
  }
  else {
     inventory.set(product, quantity);
  }
  return inventory;
};

const inventory = new Map([
  ["Apples", 10],
  ["Oranges", 20]
]);

// 1. Update an existing product
const result = updateInventory(inventory, "Apples", 5);

assert.strictEqual(result.get("Apples"), 15);

console.log("Test 1 passed!");

// 2. Other product remains unchanged
assert.strictEqual(result.get("Oranges"), 20);
console.log("Test 2 passed!");

// 3. Add a new product
updateInventory(inventory, "Bananas", 8);

assert.strictEqual(inventory.get("Bananas"), 8);
assert.strictEqual(inventory.size, 3);
console.log("Test 3 passed!");

// 4. Return the original Map
assert.strictEqual(result, inventory);
console.log("Test 4 passed!");

// 5. Verify the complete Map
assert.deepStrictEqual(inventory, new Map([
  ["Apples", 15],
  ["Oranges", 20],
  ["Bananas", 8]
]));

console.log("Test 5 passed!");

console.log("\nAll 5 tests passed!");

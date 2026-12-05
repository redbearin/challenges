"use strict";

const assert = require("assert").strict;

const summarizeSales = (sales) => [
  ...sales.reduce((acc, sale) => {
    if (sale.status !== "completed") {
      return acc;
    }

    if(!acc.has(sale.category)) {
      acc.set(sale.category, {
        category: sale.category,
        totalQuantity: 0,
        totalRevenue: 0,
        saleCount: 0
      });
    }

    const summary = acc.get(sale.category);
    summary.totalQuantity += sale.quantity;
    summary.totalRevenue += sale.quantity * sale.unitPrice;
    summary.saleCount += 1;

    return acc;
  }, new Map()).values()
];

const sales = [
  {
    id: 101,
    category: "Electronics",
    quantity: 2,
    unitPrice: 500,
    status: "completed",
    region: "West"
  },
  {
    id: 102,
    category: "Furniture",
    quantity: 3,
    unitPrice: 200,
    status: "completed"
  },
  {
    id: 103,
    category: "Electronics",
    quantity: 1,
    unitPrice: 300,
    status: "completed"
  },
  {
    id: 104,
    category: "Clothing",
    quantity: 5,
    unitPrice: 40,
    status: "pending"
  },
  {
    id: 105,
    category: "Furniture",
    quantity: 2,
    unitPrice: 150,
    status: "cancelled"
  },
  {
    id: 106,
    category: "Clothing",
    quantity: 4,
    unitPrice: 50,
    status: "completed"
  },
  {
    id: 107,
    category: "Electronics",
    quantity: 3,
    unitPrice: 100,
    status: "completed"
  }
];

console.log(summarizeSales(sales));

const original = structuredClone(sales);

// 1. Complete expected result
const result = summarizeSales(sales);

assert.deepStrictEqual(result, [
  {
    category: "Electronics",
    totalQuantity: 6,
    totalRevenue: 1600,
    saleCount: 3
  },
  {
    category: "Furniture",
    totalQuantity: 3,
    totalRevenue: 600,
    saleCount: 1
  },
  {
    category: "Clothing",
    totalQuantity: 4,
    totalRevenue: 200,
    saleCount: 1
  }
]);

console.log("Test 1: Complete result passed!");

// 2. New array
assert.notStrictEqual(result, sales);

console.log("Test 2: New array passed!");

// 3. Empty input
const empty = [];
const emptyResult = summarizeSales(empty);

assert.deepStrictEqual(emptyResult, []);
assert.notStrictEqual(emptyResult, empty);

console.log("Test 3: Empty input passed!");

// 4. No completed sales
const incomplete = [
  {
    id: 201,
    category: "Books",
    quantity: 2,
    unitPrice: 20,
    status: "pending"
  },
  {
    id: 202,
    category: "Books",
    quantity: 3,
    unitPrice: 20,
    status: "cancelled"
  }
];

assert.deepStrictEqual(summarizeSales(incomplete), []);

console.log("Test 4: No completed sales passed!");

// 5. Single completed sale
const single = [
  {
    id: 301,
    category: "Books",
    quantity: 3,
    unitPrice: 25,
    status: "completed"
  }
];

assert.deepStrictEqual(summarizeSales(single), [
  {
    category: "Books",
    totalQuantity: 3,
    totalRevenue: 75,
    saleCount: 1
  }
]);

console.log("Test 5: Single sale passed!");

// 6. Multiple sales in the same category
const sameCategory = [
  {
    id: 401,
    category: "Books",
    quantity: 2,
    unitPrice: 10,
    status: "completed"
  },
  {
    id: 402,
    category: "Books",
    quantity: 4,
    unitPrice: 15,
    status: "completed"
  }
];

assert.deepStrictEqual(summarizeSales(sameCategory), [
  {
    category: "Books",
    totalQuantity: 6,
    totalRevenue: 80,
    saleCount: 2
  }
]);

console.log("Test 6: Same category passed!");

// 7. Zero quantity
const zeroQuantity = [
  {
    id: 501,
    category: "Books",
    quantity: 0,
    unitPrice: 25,
    status: "completed"
  }
];

assert.deepStrictEqual(summarizeSales(zeroQuantity), [
  {
    category: "Books",
    totalQuantity: 0,
    totalRevenue: 0,
    saleCount: 1
  }
]);

console.log("Test 7: Zero quantity passed!");

// 8. Zero unit price
const zeroPrice = [
  {
    id: 601,
    category: "Books",
    quantity: 5,
    unitPrice: 0,
    status: "completed"
  }
];

assert.deepStrictEqual(summarizeSales(zeroPrice), [
  {
    category: "Books",
    totalQuantity: 5,
    totalRevenue: 0,
    saleCount: 1
  }
]);

console.log("Test 8: Zero unit price passed!");

// 9. Category insertion order
const categoryOrder = [
  {
    id: 701,
    category: "A",
    quantity: 1,
    unitPrice: 10,
    status: "pending"
  },
  {
    id: 702,
    category: "B",
    quantity: 1,
    unitPrice: 20,
    status: "completed"
  },
  {
    id: 703,
    category: "A",
    quantity: 1,
    unitPrice: 30,
    status: "completed"
  }
];

assert.deepStrictEqual(summarizeSales(categoryOrder), [
  {
    category: "B",
    totalQuantity: 1,
    totalRevenue: 20,
    saleCount: 1
  },
  {
    category: "A",
    totalQuantity: 1,
    totalRevenue: 30,
    saleCount: 1
  }
]);

console.log("Test 9: Category order passed!");

// 10. Case-sensitive categories
const caseSensitive = [
  {
    id: 801,
    category: "Books",
    quantity: 1,
    unitPrice: 10,
    status: "completed"
  },
  {
    id: 802,
    category: "books",
    quantity: 2,
    unitPrice: 20,
    status: "completed"
  }
];

assert.deepStrictEqual(summarizeSales(caseSensitive), [
  {
    category: "Books",
    totalQuantity: 1,
    totalRevenue: 10,
    saleCount: 1
  },
  {
    category: "books",
    totalQuantity: 2,
    totalRevenue: 40,
    saleCount: 1
  }
]);

console.log("Test 10: Case sensitivity passed!");

// 11. Additional input properties
const additional = [
  {
    id: 901,
    category: "Books",
    quantity: 2,
    unitPrice: 15,
    status: "completed",
    customer: "Alice",
    region: "West"
  }
];

const additionalOriginal = structuredClone(additional);

assert.deepStrictEqual(summarizeSales(additional), [
  {
    category: "Books",
    totalQuantity: 2,
    totalRevenue: 30,
    saleCount: 1
  }
]);

assert.deepStrictEqual(additional, additionalOriginal);

console.log("Test 11: Additional properties passed!");

// 12. Newly created summary objects
const repeated = summarizeSales(sales);

assert.deepStrictEqual(repeated, result);
assert.notStrictEqual(repeated, result);

repeated.forEach((summary, idx) => {
  assert.notStrictEqual(summary, result[idx]);
});

console.log("Test 12: New summary objects passed!");

// 13. Independent category summaries
assert.notStrictEqual(result[0], result[1]);
assert.notStrictEqual(result[0], result[2]);
assert.notStrictEqual(result[1], result[2]);

console.log("Test 13: Independent summaries passed!");

// 14. Categories without completed sales
const mixed = [
  {
    id: 1001,
    category: "Books",
    quantity: 2,
    unitPrice: 10,
    status: "completed"
  },
  {
    id: 1002,
    category: "Tools",
    quantity: 3,
    unitPrice: 20,
    status: "cancelled"
  }
];

assert.deepStrictEqual(summarizeSales(mixed), [
  {
    category: "Books",
    totalQuantity: 2,
    totalRevenue: 20,
    saleCount: 1
  }
]);

console.log("Test 14: Excluded categories passed!");

// 15. Original data unchanged
assert.deepStrictEqual(sales, original);

console.log("Test 15: Immutability passed!");

console.log("\nAll 15 tests passed!");
Problem statement
Write a function that calculates the total quantity sold, total revenue, and number of sales for each product.

Revenue for each sale is calculated as quantity * unitPrice.

Return a Map with product names as keys and objects containing totalQuantity, totalRevenue, and saleCount as values.
Function signature
const summarizeProductSales = sales => {
  // Your implementation
};


Input and function call
const sales = [
  { product: "Apples", quantity: 10, unitPrice: 2 },
  { product: "Oranges", quantity: 5, unitPrice: 3 },
  { product: "Apples", quantity: 6, unitPrice: 3 },
  { product: "Bananas", quantity: 8, unitPrice: 2 },
  { product: "Oranges", quantity: 8, unitPrice: 3 },
  { product: "Apples", quantity: 4, unitPrice: 2 }
];

console.log(summarizeProductSales(sales));


Expected console output
Map(3) {
  'Apples' => { totalQuantity: 20, totalRevenue: 46, saleCount: 3 },
  'Oranges' => { totalQuantity: 13, totalRevenue: 39, saleCount: 2 },
  'Bananas' => { totalQuantity: 8, totalRevenue: 16, saleCount: 1 }
}


Restrictions
- Use new Map(), for...of, .get(), and .set().
- Product names are case-sensitive strings.
- Quantities and unit prices are nonnegative integers.
- Unit prices may vary between sales of the same product.
- Count every sale, including those with zero quantity or zero unit price.
- Preserve the order in which products first appear.
- Each Map value must be a new object containing exactly the three specified properties.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
Problem statement
Write a function that calculates the total quantity received for each product. Use a Map to accumulate quantities for products that appear more than once.
Function signature
const summarizeInventory = shipments => {
  // Your implementation
};


Input and function call
const shipments = [
  { product: "Apples", quantity: 10 },
  { product: "Oranges", quantity: 20 },
  { product: "Apples", quantity: 5 },
  { product: "Bananas", quantity: 8 },
  { product: "Oranges", quantity: 7 },
  { product: "Apples", quantity: 3 }
];

console.log(summarizeInventory(shipments));


Each object represents an incoming shipment. The quantity represents additional units received, not the current inventory total.
Expected console output
Map(3) { 'Apples' => 18, 'Oranges' => 27, 'Bananas' => 8 }


Expected DOM output
Product	Total Quantity
Apples	18
Oranges	27
Bananas	8

Restrictions
- Use new Map(), for...of, .has(), .get(), and .set().
- Assume product names are strings and quantities are nonnegative integers.
- Product names are case-sensitive.
- Include products with a quantity of zero.
- Preserve the order in which products first appear.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
- Perform DOM data conversion outside the function.
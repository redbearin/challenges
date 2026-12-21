Write a function that calculates the total quantity received and the number of shipments for each product.

Return a Map with product names as keys and objects containing totalQuantity and shipmentCount as values.
Function signature
const summarizeShipments = shipments => {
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

console.log(summarizeShipments(shipments));

Expected console output
Map(3) {
  'Apples' => { totalQuantity: 18, shipmentCount: 3 },
  'Oranges' => { totalQuantity: 27, shipmentCount: 2 },
  'Bananas' => { totalQuantity: 8, shipmentCount: 1 }
}

Restrictions
- Use new Map(), for...of, .get(), and .set(). Using .has() is optional.
- Assume product names are strings and quantities are nonnegative integers.
- Product names are case-sensitive.
- Count every shipment, including shipments with zero quantity.
- Preserve the order in which products first appear.
- Each Map value must be a new object containing exactly totalQuantity and shipmentCount.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
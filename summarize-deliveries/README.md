Problem statement
Write a function that calculates the total number of packages delivered and the total miles driven by each driver.

Return a Map with driver names as keys and objects containing totalPackages and totalMiles as values.
Function signature
const summarizeDeliveries = deliveries => {
  // Your implementation
};


Input and function call
const deliveries = [
  { driver: "Alice", packages: 10, miles: 25 },
  { driver: "Bob", packages: 8, miles: 20 },
  { driver: "Alice", packages: 5, miles: 15 },
  { driver: "Charlie", packages: 12, miles: 30 },
  { driver: "Bob", packages: 7, miles: 18 }
];

console.log(summarizeDeliveries(deliveries));


Expected console output
Map(3) {
  'Alice' => { totalPackages: 15, totalMiles: 40 },
  'Bob' => { totalPackages: 15, totalMiles: 38 },
  'Charlie' => { totalPackages: 12, totalMiles: 30 }
}


Restrictions
- Use new Map(), for...of, .get(), and .set().
- Driver names are case-sensitive strings.
- Packages and miles are nonnegative integers.
- Include drivers with zero packages and miles.
- Preserve insertion order.
- Each Map value must be a new object containing exactly the two specified properties.
- Do not modify the original data.
- Always return a new Map, even for empty input.
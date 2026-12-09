Problem Statement

Write a function named countProducts that accepts an array of product names and counts how many times each product appears.

Use a Map to store each unique product name and its corresponding count. Preserve the order in which products first appear, and do not modify the original array.

Sample Input

const products = [
  "Apples",
  "Oranges",
  "Apples",
  "Bananas",
  "Oranges",
  "Apples"
];

Expected Return Value

Map(3) {
  "Apples" => 3,
  "Oranges" => 2,
  "Bananas" => 1
}

Return a new Map for every function call. If the input array is empty, return an empty Map.

DOM Output

Convert the returned Map into an array of subarrays:

[
  ["Apples", 3],
  ["Oranges", 2],
  ["Bananas", 1]
]

Display the results in an HTML table:

Product

Quantity

Apples

3

Oranges

2

Bananas

1

Implementation Requirements

Use new Map().

Use a for...of loop.

Use .has(), .get(), and .set().

Treat product names as case-sensitive.

Keep the business logic separate from the DOM presentation logic.
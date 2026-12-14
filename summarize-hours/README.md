Problem statement
Write a function that calculates the total hours worked by each employee. An employee may have multiple time entries.

Return a Map containing employee names as keys and their total hours worked as values.
Function signature
const summarizeHours = entries => {
  // Your implementation
};


Input and function call
const entries = [
  { employee: "Alice", hours: 8 },
  { employee: "Bob", hours: 6 },
  { employee: "Alice", hours: 7 },
  { employee: "Charlie", hours: 4 },
  { employee: "Bob", hours: 8 },
  { employee: "Alice", hours: 5 }
];

console.log(summarizeHours(entries));


Expected console output
Map(3) { 'Alice' => 20, 'Bob' => 14, 'Charlie' => 4 }


Restrictions
- Use new Map(), for...of, .has(), .get(), and .set().
- Assume employee names are strings and hours are nonnegative integers.
- Employee names are case-sensitive.
- Include employees with zero hours.
- Preserve the order in which employees first appear.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
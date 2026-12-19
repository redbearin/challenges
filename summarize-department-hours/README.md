This time, we'll store an object as the Map value instead of a single number.
Problem statement
Write a function that calculates the total hours worked and the number of work entries for each department.

Return a Map with department names as keys and objects containing totalHours and entryCount as values.
Function signature
const summarizeDepartmentHours = entries => {
  // Your implementation
};


Input and function call
const entries = [
  { department: "Sales", hours: 8 },
  { department: "IT", hours: 6 },
  { department: "Sales", hours: 5 },
  { department: "HR", hours: 7 },
  { department: "IT", hours: 4 },
  { department: "Sales", hours: 3 }
];

console.log(summarizeDepartmentHours(entries));


Expected console output
Map(3) {
  'Sales' => { totalHours: 16, entryCount: 3 },
  'IT' => { totalHours: 10, entryCount: 2 },
  'HR' => { totalHours: 7, entryCount: 1 }
}


Restrictions
- Use new Map(), for...of, .has(), .get(), and .set().
- Assume department names are strings and hours are nonnegative integers.
- Department names are case-sensitive.
- Count every entry, including entries with zero hours.
- Preserve the order in which departments first appear.
- Each Map value must be a new object containing exactly totalHours and entryCount.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
Syntax refresher
The same key-value concept applies. The only difference is that the value is now an object.
const example = new Map();

example.set("Sales", { totalHours: 8, entryCount: 1 });

console.log(example.get("Sales"));


Output:
{ totalHours: 8, entryCount: 1 }


Notice that .get() now retrieves an entire object rather than a number.
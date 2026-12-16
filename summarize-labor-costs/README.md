Problem statement
Write a function that calculates the total labor cost for each department.

Each work entry contains a department name, hours worked, and an hourly rate.

Calculate the labor cost for each entry by multiplying hours by hourlyRate.

Return a Map containing department names as keys and total labor costs as values.
Function signature
const summarizeLaborCosts = entries => {
  // Your implementation
};


Input and function call
const entries = [
  { department: "Sales", hours: 8, hourlyRate: 25 },
  { department: "IT", hours: 6, hourlyRate: 40 },
  { department: "Sales", hours: 5, hourlyRate: 30 },
  { department: "HR", hours: 7, hourlyRate: 20 },
  { department: "IT", hours: 4, hourlyRate: 45 },
  { department: "Sales", hours: 3, hourlyRate: 25 }
];

console.log(summarizeLaborCosts(entries));


Expected console output
Map(3) { 'Sales' => 425, 'IT' => 420, 'HR' => 140 }


Restrictions
- Use new Map(), for...of, .has(), .get(), and .set().
- Assume department names are strings and hours and hourly rates are nonnegative integers.
- Hourly rates may vary within the same department.
- Department names are case-sensitive.
- Include departments with zero labor costs.
- Preserve the order in which departments first appear.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
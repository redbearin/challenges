Problem statement
Write a function that calculates the total number of units produced and the total number of defective units for each factory.

Return a Map with factory names as keys and objects containing totalProduced and totalDefective as values.
Function signature
const summarizeProduction = records => {
  // Your implementation
};


Input and function call
const records = [
  { factory: "North", produced: 100, defective: 3 },
  { factory: "South", produced: 150, defective: 5 },
  { factory: "North", produced: 200, defective: 4 },
  { factory: "West", produced: 120, defective: 2 },
  { factory: "South", produced: 80, defective: 1 },
  { factory: "North", produced: 50, defective: 0 }
];

console.log(summarizeProduction(records));


Expected console output
Map(3) {
  'North' => { totalProduced: 350, totalDefective: 7 },
  'South' => { totalProduced: 230, totalDefective: 6 },
  'West' => { totalProduced: 120, totalDefective: 2 }
}


Restrictions
- Use new Map(), for...of, .get(), and .set(). Using .has() is optional.
- Factory names are case-sensitive strings.
- produced and defective are nonnegative integers.
- produced includes defective units, and defective never exceeds produced.
- Include factories with zero production.
- Preserve the order in which factories first appear.
- Each Map value must be a new object containing exactly totalProduced and totalDefective.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
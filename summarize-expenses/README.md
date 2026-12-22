Write a function that calculates the total expense amount and the number of expenses for each category.

Return a Map with category names as keys and objects containing totalAmount and expenseCount as values.
Function signature
const summarizeExpenses = expenses => {
  // Your implementation
};


Input and function call
const expenses = [
  { category: "Travel", amount: 150 },
  { category: "Meals", amount: 40 },
  { category: "Travel", amount: 200 },
  { category: "Supplies", amount: 75 },
  { category: "Meals", amount: 60 },
  { category: "Travel", amount: 100 }
];

console.log(summarizeExpenses(expenses));


Expected console output
Map(3) {
  'Travel' => { totalAmount: 450, expenseCount: 3 },
  'Meals' => { totalAmount: 100, expenseCount: 2 },
  'Supplies' => { totalAmount: 75, expenseCount: 1 }
}


Restrictions
- Use new Map(), for...of, .get(), and .set(). Using .has() is optional.
- Category names are case-sensitive strings.
- Amounts are nonnegative integers.
- Count every expense, including zero amounts.
- Preserve the order in which categories first appear.
- Each Map value must be a new object containing exactly totalAmount and expenseCount.
- Do not modify the input array or its objects.
- Always return a new Map, including for empty input.
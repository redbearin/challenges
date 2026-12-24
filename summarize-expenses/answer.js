const summarizeExpenses = expenses => {
  const expenseSum = new Map();
  for (const {category, amount} of expenses) {
    const expense = expenseSum.get(category) ?? {totalAmount: 0, expenseCount: 0};
    expense.totalAmount += amount;
    expense.expenseCount += 1;
    expenseSum.set(category, expense);
  }
  return [...expenseSum];
};

const expenses = [
  { category: "Travel", amount: 150 },
  { category: "Meals", amount: 40 },
  { category: "Travel", amount: 200 },
  { category: "Supplies", amount: 75 },
  { category: "Meals", amount: 60 },
  { category: "Travel", amount: 100 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeExpenses(expenses));
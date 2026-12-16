const summarizeHours = entries => {
  const ttlHours = new Map();
  for (const entry of entries) {
    if (ttlHours.has(entry.employee)) {
      ttlHours.set(entry.employee, ttlHours.get(entry.employee) + entry.hours);
    }
    else {
      ttlHours.set(entry.employee, entry.hours);
    }
  }
  return [...ttlHours];
};

const entries = [
  { employee: "Alice", hours: 8 },
  { employee: "Bob", hours: 6 },
  { employee: "Alice", hours: 7 },
  { employee: "Charlie", hours: 4 },
  { employee: "Bob", hours: 8 },
  { employee: "Alice", hours: 5 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeHours(entries));
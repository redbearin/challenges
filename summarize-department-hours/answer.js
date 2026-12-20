const summarizeDepartmentHours = entries => {
  const summary = new Map();
  for (const {department, hours} of entries) {
    const entry = summary.get(department) || {totalHours: 0, entryCount: 0};
    entry.totalHours += hours;
    entry.entryCount += 1;
    summary.set(department, entry);
  }
  return [...summary];
};

const entries = [
  { department: "Sales", hours: 8 },
  { department: "IT", hours: 6 },
  { department: "Sales", hours: 5 },
  { department: "HR", hours: 7 },
  { department: "IT", hours: 4 },
  { department: "Sales", hours: 3 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeDepartmentHours(entries));
const summarizeLaborCosts = entries => {
  const ttlDeptSales = new Map();
  for (const entry of entries) {
    if (ttlDeptSales.has(entry.department)) {
      ttlDeptSales.set(entry.department, ttlDeptSales.get(entry.department) + entry.hours * entry.hourlyRate);
    }
    else {
      ttlDeptSales.set(entry.department, entry.hours * entry.hourlyRate);
    }
  }
  return ttlDeptSales;
};

const entries = [
  { department: "Sales", hours: 8, hourlyRate: 25 },
  { department: "IT", hours: 6, hourlyRate: 40 },
  { department: "Sales", hours: 5, hourlyRate: 30 },
  { department: "HR", hours: 7, hourlyRate: 20 },
  { department: "IT", hours: 4, hourlyRate: 45 },
  { department: "Sales", hours: 3, hourlyRate: 25 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeLaborCosts(entries));

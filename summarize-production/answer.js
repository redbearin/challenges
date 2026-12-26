const summarizeProduction = records => {
  const factorySum = new Map();
  for (const {factory, produced, defective} of records) {
    const record = factorySum.get(factory) ?? {totalProduced: 0, totalDefective: 0 };
    record.totalProduced += produced;
    record.totalDefective += defective;
    factorySum.set(factory, record)
  }
  return [...factorySum];
};

const records = [
  { factory: "North", produced: 100, defective: 3 },
  { factory: "South", produced: 150, defective: 5 },
  { factory: "North", produced: 200, defective: 4 },
  { factory: "West", produced: 120, defective: 2 },
  { factory: "South", produced: 80, defective: 1 },
  { factory: "North", produced: 50, defective: 0 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeProduction(records));
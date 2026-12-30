const summarizeDeliveries = deliveries => {
  const delSum = new Map();
  for (const {driver, packages, miles} of deliveries) {
    const delivery = delSum.get(driver) ?? { totalPackages: 0, totalMiles: 0 };
    delivery.totalPackages += packages;
    delivery.totalMiles += miles;
    delSum.set(driver, delivery);
  }
  return [...delSum];
};

const deliveries = [
  { driver: "Alice", packages: 10, miles: 25 },
  { driver: "Bob", packages: 8, miles: 20 },
  { driver: "Alice", packages: 5, miles: 15 },
  { driver: "Charlie", packages: 12, miles: 30 },
  { driver: "Bob", packages: 7, miles: 18 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeDeliveries(deliveries));
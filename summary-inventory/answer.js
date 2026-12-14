const summarizeInventory = shipments => {
  const totals = new Map();
  for (const shipment of shipments) {
    if (totals.has(shipment.product)) {
      totals.set(shipment.product, totals.get(shipment.product) + shipment.quantity);
    }
    else {
      totals.set(shipment.product, shipment.quantity);     
    }
  }
  return [...totals];
};

const shipments = [
  { product: "Apples", quantity: 10 },
  { product: "Oranges", quantity: 20 },
  { product: "Apples", quantity: 5 },
  { product: "Bananas", quantity: 8 },
  { product: "Oranges", quantity: 7 },
  { product: "Apples", quantity: 3 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeInventory(shipments));
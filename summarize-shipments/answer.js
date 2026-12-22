const summarizeShipments = shipments => {
  const shipmentSummary = new Map();
  for (const {product, quantity} of shipments) {
    const shipment = shipmentSummary.get(product) ?? {totalQuantity: 0, shipmentCount: 0};
    shipment.totalQuantity += quantity;
    shipment.shipmentCount += 1;
    shipmentSummary.set(product, shipment);
  }
  return [...shipmentSummary];
};

const shipments = [
  { product: "Apples", quantity: 10 },
  { product: "Oranges", quantity: 20 },
  { product: "Apples", quantity: 5 },
  { product: "Bananas", quantity: 8 },
  { product: "Oranges", quantity: 7 },
  { product: "Apples", quantity: 3 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeShipments(shipments));
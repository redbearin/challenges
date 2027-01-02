const summarizeProductSales = sales => {
  const productTotals = new Map();
  for (const {product, quantity, unitPrice} of sales) {
    const sale = productTotals.get(product) ?? { totalQuantity: 0, totalRevenue: 0, saleCount: 0};
    sale.saleCount += 1;
    sale.totalQuantity += quantity;
    sale.totalRevenue += quantity * unitPrice;
    productTotals.set(product, sale);
  }
  return [...productTotals];
}

const sales = [
  { product: "Apples", quantity: 10, unitPrice: 2 },
  { product: "Oranges", quantity: 5, unitPrice: 3 },
  { product: "Apples", quantity: 7, unitPrice: 4 },
  { product: "Bananas", quantity: 8, unitPrice: 2 },
  { product: "Oranges", quantity: 8, unitPrice: 3 },
  { product: "Apples", quantity: 4, unitPrice: 2 }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeProductSales(sales));
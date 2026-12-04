const summarizeSales = (sales) => Object.values(
  sales.reduce((acc, sale) => {
    if (sale.status !== "completed") {
      return acc;
    }
    if(!acc[sale.category]) {
      acc[sale.category] = {
        category: sale.category,
        totalQuantity: 0,
        totalRevenue: 0,
        saleCount: 0
      };
    }
    acc[sale.category].totalQuantity += sale.quantity;
    acc[sale.category].totalRevenue += sale.quantity * sale.unitPrice;
    acc[sale.category].saleCount += 1;

    return acc;
  }, {})
);

const sales = [
  {
    id: 101,
    category: "Electronics",
    quantity: 2,
    unitPrice: 500,
    status: "completed",
    region: "West"
  },
  {
    id: 102,
    category: "Furniture",
    quantity: 3,
    unitPrice: 200,
    status: "completed"
  },
  {
    id: 103,
    category: "Electronics",
    quantity: 1,
    unitPrice: 300,
    status: "completed"
  },
  {
    id: 104,
    category: "Clothing",
    quantity: 5,
    unitPrice: 40,
    status: "pending"
  },
  {
    id: 105,
    category: "Furniture",
    quantity: 2,
    unitPrice: 150,
    status: "cancelled"
  },
  {
    id: 106,
    category: "Clothing",
    quantity: 4,
    unitPrice: 50,
    status: "completed"
  },
  {
    id: 107,
    category: "Electronics",
    quantity: 3,
    unitPrice: 100,
    status: "completed"
  }
];

document.getElementById('ans').textContent = JSON.stringify(summarizeSales(sales));
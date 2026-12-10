const countProducts = (products) => {
  const updatedProducts = new Map();
  for (const product of products) {
    if (updatedProducts.has(product)) {
      updatedProducts.set(product, updatedProducts.get(product) + 1)
    }
    else {
      updatedProducts.set(product, 1);
    }
  }
  return [...updatedProducts];
};

const products = [
  "Apples",
  "Oranges",
  "Apples",
  "Bananas",
  "Oranges",
  "Apples"
];

document.getElementById('ans').textContent = JSON.stringify(countProducts(products)); 
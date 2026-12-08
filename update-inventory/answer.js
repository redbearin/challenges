const updateInventory = (inventory, product, quantity) => {
  if (inventory.has(product)) {
    inventory.set(product,inventory.get(product) + quantity);
  }
  else {
     inventory.set(product, quantity);
  }
  console.log(inventory)
  return [...inventory];
};

const inventory = new Map([
  ["Apples", 10],
  ["Oranges", 20]
]);

document.getElementById('ans').textContent = JSON.stringify(updateInventory(inventory, "Apples", 5));


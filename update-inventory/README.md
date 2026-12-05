Write the following function:
const updateInventory = (inventory, product, quantity) => {
  // Your implementation
};


Starting data
const inventory = new Map();

inventory.set("Apples", 10);
inventory.set("Oranges", 20);


Data definitions
Parameter	Type	Description
inventory	Map	Product names and their current quantities
product	String	Product name
quantity	Number	Additional units to add

Assume quantities are nonnegative integers.
Business rules
- If the product exists, add the supplied quantity to its existing quantity.
- If the product does not exist, create an entry with the supplied quantity.
- Leave all other entries unchanged.
For this exercise, modify the original Map directly. We're deliberately leaving immutability out of this challenge.
Return value
Return the same Map that was passed into the function.
Expected output
Calling:
updateInventory(inventory, "Apples", 5);


Should produce:
Map(2) {
  "Apples" => 15,
  "Oranges" => 20
}


Then calling:
updateInventory(inventory, "Bananas", 8);


Should produce:
Map(3) {
  "Apples" => 15,
  "Oranges" => 20,
  "Bananas" => 8
}


Implementation requirements
Use .has(), .get(), and .set().
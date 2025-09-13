export {};
// TODO: Write type (or interface) Item
interface Item {
  name: string;
  price: number;
  quantity: number;
}
// TODO: Define the properties 'name', 'price', and 'quantity' within the type

// Create an empty array named 'cart' to store the items
const cart: Item[] = [];

// TODO: Implement a loop to prompt the user for item details
// Use 'while' loop to keep prompting until an empty item name is entered
while (true) {
  // TODO: Prompt user for item name, price, and quantity
  const itemName = prompt("Syötä nimi: ");

  // Break the loop if an empty item name is entered
  if (itemName === "" || itemName === null) {
    break;
  }

  let itemPriceString = prompt("Syötä hinta: ");
  if (itemPriceString === null) {
    itemPriceString = "0";
  }
  const itemPrice = parseFloat(itemPriceString);

  let itemQuantityString = prompt("Syötä lukumäärä: ");
  if (itemQuantityString === null) {
    itemQuantityString = "0";
  }
  const itemQuantity = parseFloat(itemQuantityString);

  // Create an item object and add it to the 'cart' array
  const newItem: Item = {
    name: itemName,
    price: itemPrice,
    quantity: itemQuantity,
  };
  cart.push(newItem);
}

// Calculate the total cost using the 'map' and 'reduce' functions
const totalCost = cart
  .map((item) => item.price * item.quantity)
  .reduce((sum, cost) => sum + cost, 0);

// Display the total cost to the user
console.log(`Total cost of the shopping cart: $${totalCost.toFixed(2)}`);

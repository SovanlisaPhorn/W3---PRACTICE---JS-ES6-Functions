function calculateTotalPrice(shoppingCart) {
  let totalPrice = 0;

  for (let item of shoppingCart) {
    totalPrice += item.price * item.quantity;
  }

  return totalPrice;
}

// Example shopping cart
let shoppingCart = [
  { name: "Apples", price: 2.5, quantity: 3 },
  { name: "Bananas", price: 1.5, quantity: 2 },
  { name: "Oranges", price: 3, quantity: 1 },
];

// Check that it produces the same result
let totalPrice = calculateTotalPrice(shoppingCart);
console.log("Total price:", totalPrice);

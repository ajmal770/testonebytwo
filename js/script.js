// Checkout page functionality
document.addEventListener('DOMContentLoaded', function() {
  // Load cart data and display order items
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const orderItems = document.getElementById("orderItems");
  const totalPrice = document.getElementById("totalPrice");

  let total = 0;

  if (cart.length === 0) {
    orderItems.innerHTML = '<p>Your cart is empty</p>';
  } else {
    cart.forEach((item) => {
      const div = document.createElement("div");
      div.classList.add("order-item");
      div.innerHTML = `
        <span>${item.name}</span>
        <span>₹${item.price}</span>
      `;
      orderItems.appendChild(div);
      total += item.price;
    });
  }

  totalPrice.textContent = total;
});

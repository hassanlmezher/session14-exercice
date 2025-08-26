const cartData = [
  { id: 1, name: "Item 1", quantity: 4, price: 5.0 },
  { id: 2, name: "Item 2", quantity: 2, price: 3.0 },
  { id: 3, name: "Item 3", quantity: 1, price: 49.0 },
  { id: 4, name: "Item 4", quantity: 5, price: 3.0 }
];

function reRenderUI() {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";

  cartData.forEach((item) => {
    const itemTotal = (item.quantity * item.price).toFixed(2);

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="product4.png" alt="Item">
      <div class="item-details">
        <div class="name">${item.name}</div>
        <div class="delivery">Delivery 24th July</div>
      </div>
      <div class="quantity-controls">
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <input type="text" value="${item.quantity}" readonly>
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
      <div class="item-price">$${itemTotal} <br><span class="unit-price">$${item.price.toFixed(2)}</span></div>
    `;
    container.appendChild(div);
  });

  updateTotals();
}

function changeQty(id, change) {
  const item = cartData.find((i) => i.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    const index = cartData.findIndex((i) => i.id === id);
    cartData.splice(index, 1);
  }
  reRenderUI();
}

function updateTotals() {
  const subtotal = cartData.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const shipping = 10;
  const total = subtotal + shipping;
  document.getElementById("subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("total").textContent = `$${total.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  reRenderUI();
});

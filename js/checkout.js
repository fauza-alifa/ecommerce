document.addEventListener("DOMContentLoaded", function () {
  const cartData = JSON.parse(localStorage.getItem("artisanTeaCart")) || [];
  const checkoutContainer = document.getElementById("checkout-items-container");
  const subtotalEl = document.getElementById("checkout-subtotal");
  const totalEl = document.getElementById("checkout-total");

  if (cartData.length === 0) {
    checkoutContainer.innerHTML = `
      <div class="text-center py-6">
        <i class="ri-shopping-bag-line text-4xl text-gray-300 mb-2"></i>
        <p class="text-gray-500 font-sans">Your cart is empty</p>
        <a href="shop-all.html" class="inline-block mt-3 text-amber-600 text-sm hover:underline">Shop now →</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = "$0.00";
    if (totalEl) totalEl.textContent = "$0.00";
    return;
  }

  let itemsHTML = "";
  let subtotal = 0;

  cartData.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    itemsHTML += `
      <div class="flex gap-3 items-start">
        <div class="w-16 h-16 shrink-0">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover rounded-lg border border-amber-100">
        </div>
        <div class="flex-1">
          <h4 class="font-medium text-gray-800 text-sm">${item.name}</h4>
          <p class="text-xs text-gray-500 font-sans">${item.size || "50G"} × ${item.quantity}</p>
        </div>
        <span class="font-bold text-amber-700 text-sm">$${itemTotal.toFixed(2)}</span>
      </div>
    `;
  });

  checkoutContainer.innerHTML = itemsHTML;

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;

  document
    .getElementById("place-order-btn")
    .addEventListener("click", function (e) {
      e.preventDefault();

      if (cartData.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      alert(
        "Order placed successfully! Thank you for shopping with Artisan Tea.",
      );
      localStorage.removeItem("artisanTeaCart");
      window.location.href = "index.html";
    });
});

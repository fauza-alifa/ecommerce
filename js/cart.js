let cart = document.getElementById("cart");
let cartNav = document.getElementById("cart-nav");
let closeCart = document.getElementById("close-cart");
let cartCount = document.getElementById("cart-count");

let cartData = JSON.parse(localStorage.getItem("artisanTeaCart")) || [];

function updateCartCount() {
  const totalItems = cartData.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCount) {
    cartCount.textContent = totalItems;
    if (totalItems > 0) {
      cartCount.style.display = "flex";
    } else {
      cartCount.style.display = "none";
    }
  }
}

function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartBottom = document.getElementById("cart-bottom");

  if (!cartItemsContainer) return;

  if (cartData.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="text-center py-12">
        <i class="ri-shopping-bag-line text-4xl text-gray-300 mb-4"></i>
        <p class="text-gray-500">Your cart is empty</p>
        <a href="shop-all.html" class="inline-block mt-4 group">
          <button
            class="relative text-black bg-linear-to-r from-amber-100 to-amber-50 py-2 px-6 uppercase text-sm font-medium btn-style hover:shadow-lg transition-all duration-500 ease-out overflow-hidden"
          >
            <span class="relative z-10 flex items-center gap-2">
              <span
                class="group-hover:tracking-wider transition-all duration-300"
              >
                start shopping
              </span>
              <i
                class="ri-arrow-right-line text-sm opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
              ></i>
            </span>
            <div
              class="absolute inset-0 bg-linear-to-r from-amber-200 to-amber-100 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700"
            ></div>
            <div
              class="absolute inset-0 border-2 border-transparent group-hover:border-amber-300 rounded-2xl transition-all duration-300"
            ></div>
          </button>
        </a>
      </div>
    `;
    if (cartBottom) cartBottom.style.display = "none";
    if (cartSubtotal) cartSubtotal.textContent = "$0.00";
    return;
  }

  if (cartBottom) cartBottom.style.display = "flex";

  let cartHTML = "";
  let subtotal = 0;

  cartData.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    cartHTML += `
      <div class="flex text-left mb-4 cart-item" data-index="${index}">
        <div>
          <img class="w-40 rounded-2xl" src="${item.image}" alt="${item.name}" />
        </div>
        <div class="ml-5 w-full">
          <h4 class="font-semibold">${item.name}</h4>
          <p class="font-sans text-amber-600 font-bold">$${item.price.toFixed(2)}</p>
          <p class="font-sans text-gray-500">${item.size || "50G"}</p>
          <div class="flex justify-between items-center my-4">
            <div class="flex items-center bg-amber-50 border border-amber-200 rounded-2xl p-1 group/quantity">
              <button class="decrease-btn w-7 h-7 flex items-center justify-center text-gray-700 hover:text-amber-700 hover:bg-amber-100 rounded-xl transition-all duration-300 text-xl font-bold" aria-label="Decrease quantity">
                -
              </button>
              <div class="mx-4">
                <p class="text-lg font-bold text-gray-800 group-hover/quantity:text-amber-700 transition-colors duration-300">
                  ${item.quantity}
                </p>
              </div>
              <button class="increase-btn w-7 h-7 flex items-center justify-center text-gray-700 hover:text-amber-700 hover:bg-amber-100 rounded-xl transition-all duration-300 text-xl font-bold" aria-label="Increase quantity">
                +
              </button>
            </div>
            <button class="remove-btn text-gray-400 hover:text-red-500 transition-colors duration-300">
              <i class="ri-delete-bin-7-line text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  cartItemsContainer.innerHTML = cartHTML;
  if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

  addCartEventListeners();
}

function addCartEventListeners() {
  document.querySelectorAll(".increase-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const itemElement = this.closest(".cart-item");
      if (itemElement) {
        const itemIndex = itemElement.dataset.index;
        cartData[itemIndex].quantity++;
        saveCart();
      }
    });
  });

  document.querySelectorAll(".decrease-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const itemElement = this.closest(".cart-item");
      if (itemElement) {
        const itemIndex = itemElement.dataset.index;
        if (cartData[itemIndex].quantity > 1) {
          cartData[itemIndex].quantity--;
        } else {
          cartData.splice(itemIndex, 1);
        }
        saveCart();
      }
    });
  });

  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const itemElement = this.closest(".cart-item");
      if (itemElement) {
        const itemIndex = itemElement.dataset.index;
        cartData.splice(itemIndex, 1);
        saveCart();
      }
    });
  });
}

function saveCart() {
  localStorage.setItem("artisanTeaCart", JSON.stringify(cartData));
  updateCartCount();
  renderCart();
}

function addToCart(product) {
  const existingItemIndex = cartData.findIndex(
    (item) => item.name === product.name && item.size === product.size,
  );

  if (existingItemIndex > -1) {
    cartData[existingItemIndex].quantity += product.quantity || 1;
  } else {
    cartData.push({
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.size || "50G",
      quantity: product.quantity || 1,
    });
  }

  saveCart();

  if (cartNav) {
    cartNav.classList.remove("hidden");
    setTimeout(() => {
      cartNav.classList.remove("-translate-y-full");
    }, 10);
  }
}

if (cart && cartNav) {
  cart.addEventListener("click", (e) => {
    e.preventDefault();
    cartNav.classList.remove("hidden");
    setTimeout(() => {
      cartNav.classList.remove("-translate-y-full");
    }, 10);
  });
}

if (closeCart && cartNav) {
  closeCart.addEventListener("click", (e) => {
    e.preventDefault();
    cartNav.classList.add("-translate-y-full");
    setTimeout(() => {
      cartNav.classList.add("hidden");
    }, 500);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();
  renderCart();
});

window.addToCart = addToCart;
window.renderCart = renderCart;
window.updateCartCount = updateCartCount;

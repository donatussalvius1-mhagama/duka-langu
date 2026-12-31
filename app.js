const products = [
  { name: "Mchuzi wa Nyama", price: 18000, emoji: "🍲" },
  { name: "Mchele wa Moshi", price: 35000, emoji: "🍚" },
  { name: "Mafuta ya Kupikia", price: 12000, emoji: "🫗" },
  { name: "Kahawa", price: 8500, emoji: "☕" },
  { name: "Sukari", price: 4500, emoji: "🧂" },
  { name: "Chai ya Asili", price: 6000, emoji: "🍵" },
];

const grid = document.querySelector("#product-grid");
const search = document.querySelector("#search");
const cartCount = document.querySelector("#cart-count");
const toast = document.querySelector("#toast");
let cart = 0;
let toastTimer;

function formatPrice(price) {
  return new Intl.NumberFormat("sw-TZ", {
    style: "currency",
    currency: "TZS",
    maximumFractionDigits: 0,
  }).format(price);
}

function renderProducts(items) {
  grid.innerHTML = items
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image" aria-hidden="true">${product.emoji}</div>
          <div class="product-info">
            <div>
              <h3>${product.name}</h3>
              <span class="price">${formatPrice(product.price)}</span>
            </div>
            <button class="add-button" type="button" data-name="${product.name}" aria-label="Ongeza ${product.name}">
              +
            </button>
          </div>
        </article>
      `,
    )
    .join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  cart += 1;
  cartCount.textContent = cart;
  showToast(`${button.dataset.name} imeongezwa kwenye kikapu`);
});

search.addEventListener("input", () => {
  const query = search.value.trim().toLowerCase();
  renderProducts(products.filter((product) => product.name.toLowerCase().includes(query)));
});

renderProducts(products);

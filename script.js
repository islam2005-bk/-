
if (typeof lucide !== "undefined") {
  lucide.createIcons();
}

const reservationModal = document.getElementById("reservation-modal");
const closeReservationBtn = document.getElementById("close-reservation");
const bookingForm = document.getElementById("booking-form");

const menuModal = document.getElementById("menu-modal");
const closeMenuBtn = document.getElementById("close-menu");

const cartModal = document.getElementById("cart-modal");
const closeCartBtn = document.getElementById("close-cart");

const contactModal = document.getElementById("contact-modal");
const closeContactBtn = document.getElementById("close-contact");

const openReservationTriggers = document.querySelectorAll(
  'a[href="#reservation"], .open-reservation, [data-open-reservation]'
);
const openMenuTriggers = document.querySelectorAll(
  'a[href="#menu"], .open-menu, [data-open-menu]'
);
const openContactTriggers = document.querySelectorAll(
  'a[href="#contact"], .open-contact, [data-open-contact]'
);

function closeAllModals() {
  if (reservationModal) reservationModal.classList.remove("active");
  if (menuModal) menuModal.classList.remove("active");
  if (cartModal) cartModal.classList.remove("active");
  if (contactModal) contactModal.classList.remove("active");
}

function openReservationModal(event) {
  if (event) event.preventDefault();
  closeAllModals();
  if (reservationModal) reservationModal.classList.add("active");
}

function closeReservationModal() {
  if (reservationModal) reservationModal.classList.remove("active");
}

openReservationTriggers.forEach((btn) => {
  btn.addEventListener("click", openReservationModal);
});

if (closeReservationBtn) {
  closeReservationBtn.addEventListener("click", closeReservationModal);
}

if (reservationModal) {
  reservationModal.addEventListener("click", (event) => {
    if (event.target === reservationModal) closeReservationModal();
  });
}

function openMenuModal(event) {
  if (event) event.preventDefault();
  closeAllModals();
  if (menuModal) menuModal.classList.add("active");
}

function closeMenuModal() {
  if (menuModal) menuModal.classList.remove("active");
}

openMenuTriggers.forEach((btn) => {
  btn.addEventListener("click", openMenuModal);
});

if (closeMenuBtn) {
  closeMenuBtn.addEventListener("click", closeMenuModal);
}

if (menuModal) {
  menuModal.addEventListener("click", (event) => {
    if (event.target === menuModal) closeMenuModal();
  });
}

function openCartModal() {
  closeAllModals();
  renderCart();
  if (cartModal) cartModal.classList.add("active");
}

function closeCartModal() {
  if (cartModal) cartModal.classList.remove("active");
}

if (closeCartBtn) {
  closeCartBtn.addEventListener("click", closeCartModal);
}

if (cartModal) {
  cartModal.addEventListener("click", (event) => {
    if (event.target === cartModal) closeCartModal();
  });
}

function openContactModal(event) {
  if (event) event.preventDefault();
  closeAllModals();
  if (contactModal) contactModal.classList.add("active");
}

function closeContactModal() {
  if (contactModal) contactModal.classList.remove("active");
}

openContactTriggers.forEach((btn) => {
  btn.addEventListener("click", openContactModal);
});

if (closeContactBtn) {
  closeContactBtn.addEventListener("click", closeContactModal);
}

if (contactModal) {
  contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) closeContactModal();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAllModals();
  }
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("guest-name")?.value.trim();
    const phone = document.getElementById("guest-phone")?.value.trim();
    const origin = document.getElementById("guest-origin")?.value;
    const guests = document.getElementById("guests-count")?.value;
    const date = document.getElementById("booking-date")?.value;

    const originText =
      origin === "outside"
        ? "من خارج الولاية (يُحسب الزفيطي بـ 800 د.ج)"
        : "من داخل الولاية (1000 د.ج)";

    alert(
      `تم تسجيل طلب الحجز بنجاح!\n\n` +
        `الاسم: ${name}\n` +
        `الهاتف: ${phone}\n` +
        `الوضعية: ${originText}\n` +
        `عدد الأشخاص: ${guests}\n` +
        `الوقت: ${date}`
    );

    bookingForm.reset();
    closeReservationModal();
  });
}

let cart = [];
let customerType = "local";

function getZfitiPrice() {
  return customerType === "outside" ? 800 : 1000;
}

function updateCustomerType() {
  const selected = document.querySelector('input[name="customerType"]:checked');
  customerType = selected ? selected.value : "local";

  const zfitiPriceEl = document.getElementById("price-zfiti");
  if (zfitiPriceEl) {
    zfitiPriceEl.textContent = `${getZfitiPrice()} د.ج`;
  }
}

function readCardQty(inputId, maxLimit) {
  const input = document.getElementById(inputId);
  let qty = parseInt(input?.value, 10) || 1;
  if (qty < 1) qty = 1;
  if (maxLimit && qty > maxLimit) {
    alert(`الحد الأقصى المسموح هو ${maxLimit}.`);
    qty = maxLimit;
  }
  if (input) input.value = qty;
  return qty;
}

function addFromCard(name, price, inputId, maxLimit) {
  const qty = readCardQty(inputId, maxLimit);
  addDishToCart(name, price, qty, maxLimit);
}

function addZfitiToCart(inputId, maxLimit) {
  const qty = readCardQty(inputId, maxLimit);
  const price = getZfitiPrice();
  const label =
    customerType === "outside" ? "زفيطي (من خارج الولاية)" : "زفيطي";
  addDishToCart(label, price, qty, maxLimit);
}

function addDishToCart(name, price, qtyToAdd = 1, maxLimit = 50) {
  const existingItem = cart.find((item) => item.name === name && item.price === price);
  if (existingItem) {
    const nextQty = existingItem.qty + qtyToAdd;
    existingItem.qty = Math.min(nextQty, existingItem.maxLimit || maxLimit);
  } else {
    cart.push({ name, price, qty: Math.min(qtyToAdd, maxLimit), maxLimit });
  }
  updateCartBadge();
  renderCart();
}

function changeItemQty(index, delta) {
  const item = cart[index];
  if (!item) return;
  const nextQty = item.qty + delta;
  if (nextQty <= 0) {
    cart.splice(index, 1);
  } else if (item.maxLimit && nextQty > item.maxLimit) {
    alert(`الحد الأقصى المسموح هو ${item.maxLimit}.`);
  } else {
    item.qty = nextQty;
  }
  updateCartBadge();
  renderCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartBadge();
  renderCart();
}

function clearCart() {
  cart = [];
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const countEl = document.getElementById("cart-count");
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) {
    countEl.textContent = totalQty;
  }
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const totalEl = document.getElementById("cart-total");
  if (!container || !totalEl) return;

  if (cart.length === 0) {
    container.innerHTML = `<p class="cart-empty">السلة فارغة حالياً، أضف أطباقاً أو مشروبات من القائمة.</p>`;
    totalEl.textContent = "0 د.ج";
    return;
  }

  container.innerHTML = cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>${item.price} د.ج للوحدة — المجموع: ${item.price * item.qty} د.ج</span>
        </div>
        <div class="cart-item-controls">
          <button type="button" class="qty-btn" onclick="changeItemQty(${index}, -1)">-</button>
          <span class="qty-value">${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeItemQty(${index}, 1)">+</button>
          <button type="button" class="remove-btn" onclick="removeCartItem(${index})">حذف</button>
        </div>
      </div>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.textContent = `${total} د.ج`;
}

function checkoutCart() {
  if (cart.length === 0) {
    alert("السلة فارغة حالياً.");
    return;
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const summary = cart
    .map((item) => `- ${item.name} × ${item.qty} = ${item.price * item.qty} د.ج`)
    .join("\n");

  alert(`تم تأكيد طلبك بنجاح!\n\n${summary}\n\nالمجموع الكلي: ${total} د.ج`);
  clearCart();
  closeCartModal();
}

function toggleCart() {
  openCartModal();
}

function filterMenu(category, clickedBtn) {
  const categories = document.querySelectorAll(".menu-category");
  const buttons = document.querySelectorAll(".tab-btn");

  buttons.forEach((btn) => btn.classList.remove("active"));
  if (clickedBtn) {
    clickedBtn.classList.add("active");
  }

  categories.forEach((cat) => {
    if (category === "all" || cat.dataset.category === category) {
      cat.style.display = "block";
    } else {
      cat.style.display = "none";
    }
  });
}
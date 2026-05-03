let bikes = [];
async function loadBikesFromXML() 
{
  try 
  {
    const response = await fetch('bikes.xml');
    if (!response.ok) throw new Error('Ошибка загрузки XML');
    const text = await response.text();
    const parser = new DOMParser();
    const xml = parser.parseFromString(text, 'application/xml');
    const bikeNodes = xml.querySelectorAll('bike');
    bikes = Array.from(bikeNodes).map(node => ({
      id: parseInt(node.getAttribute('id')),
      name: node.getAttribute('name'),
      price: parseInt(node.getAttribute('price')),
      cc: parseInt(node.getAttribute('cc')),
      engineGroup: node.getAttribute('engineGroup'),
      type: node.getAttribute('type'),
      hp: parseInt(node.getAttribute('hp')),
      image: node.getAttribute('image'),
      fuel: parseFloat(node.getAttribute('fuel')),
      weight: parseInt(node.getAttribute('weight')),
      seatHeight: parseInt(node.getAttribute('seatHeight')),
      abs: node.getAttribute('abs')
    }));
    if (document.getElementById('catalogGrid')) 
    {
      renderCatalog();
    }
    if (document.getElementById('productDetailContainer')) 
    {
      renderProduct();
    }
  } catch (error) 
  {
    console.error('Не удалось загрузить bikes.xml:', error);
  }
}
let cart = [];
function loadCart() 
{
  const saved = localStorage.getItem("motodriveCart");
  if (saved) cart = JSON.parse(saved);
  updateCartUI();
}
function saveCart() 
{
  localStorage.setItem("motodriveCart", JSON.stringify(cart));
  updateCartUI();
}
function updateCartUI() 
{
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartCountSpan = document.getElementById("cartCount");
  if (cartCountSpan) cartCountSpan.innerText = count;
  const cartContainer = document.getElementById("cartItemsList");
  const totalSpan = document.getElementById("cartTotalAmount");
  if (!cartContainer || !totalSpan) return;
  let total = 0;
  if (cart.length === 0) 
  {
    cartContainer.innerHTML = "<div class='cart-item'>Корзина пуста</div>";
  } 
  else 
  {
    cartContainer.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong><br>
            ${item.price}$ × ${item.qty}
          </div>
          <div>
            <button class="btn-outline remove-item" data-id="${item.id}" style="padding:4px 12px;">Удалить</button>
          </div>
        </div>
      `
      )
      .join("");
    total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    document.querySelectorAll(".remove-item").forEach((btn) => 
      {
      btn.addEventListener("click", (e) => 
        {
        const id = parseInt(btn.dataset.id);
        cart = cart.filter((i) => i.id !== id);
        saveCart();
        showToast("Товар удален из корзины");
      });
    });
  }
  totalSpan.innerText = total;
}
function addToCart(bike) 
{
  const existing = cart.find((i) => i.id === bike.id);
  if (existing) existing.qty++;
  else cart.push({ ...bike, qty: 1 });
  saveCart();
  showToast(`${bike.name} добавлен в корзину`);
  const sidebar = document.getElementById("cartSidebar");
  if (sidebar) sidebar.classList.add("open");
}
function showToast(msg) 
{
  let toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.innerHTML = `<i class="fas fa-check-circle" style="color:var(--success);"></i> ${msg}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}
function showOrderForm() 
{
  const oldOverlay = document.querySelector(".modal-overlay");
  if (oldOverlay) oldOverlay.remove();
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  overlay.innerHTML = `
    <div class="modal-content">
      <button class="modal-close">&times;</button>
      <h2 class="modal-title">Оформление заказа</h2>
      <form id="orderForm">
        <div class="form-group">
          <label for="name">Ваше имя *</label>
          <input type="text" id="name" name="name" placeholder="Иван Иванов" required>
        </div>
        <div class="form-group">
          <label for="phone">Телефон *</label>
          <input type="tel" id="phone" name="phone" placeholder="+375 (29) 123-45-67" required>
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" placeholder="example@mail.ru">
        </div>
        <div class="form-group">
          <p class="total-in-form">Итого: <strong>${total} $</strong></p>
        </div>
        <button type="submit" class="btn-primary" style="width:100%">Отправить заказ</button>
      </form>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector(".modal-close").addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", (e) => 
    {
    if (e.target === overlay) overlay.remove();
  });
  overlay.querySelector("#orderForm").addEventListener("submit", (e) => 
    {
    e.preventDefault();
    const name = overlay.querySelector("#name").value.trim();
    const phone = overlay.querySelector("#phone").value.trim();
    if (!name || !phone) 
      {
      showToast("Пожалуйста, заполните обязательные поля");
      return;
    }
    showToast(`Спасибо, ${name}! Ваш заказ на сумму ${total} $ оформлен.`);
    cart = [];
    saveCart();
    overlay.remove();
    const cartSidebar = document.getElementById("cartSidebar");
    if (cartSidebar) cartSidebar.classList.remove("open");
  });
}
document.addEventListener("DOMContentLoaded", async () => 
  {
  loadCart();
  await loadBikesFromXML();
  const cartIcon = document.getElementById("cartIcon");
  const cartSidebar = document.getElementById("cartSidebar");
  const closeCartBtn = document.getElementById("closeCartBtn");
  if (cartIcon && cartSidebar) 
  {
    cartIcon.addEventListener("click", () => cartSidebar.classList.add("open"));
    if (closeCartBtn)
      closeCartBtn.addEventListener("click", () => cartSidebar.classList.remove("open"));
  }
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => 
      {
      if (cart.length === 0) 
        {
        showToast("Корзина пуста");
        return;
      }
      showOrderForm();
    });
  }
  const burger = document.getElementById("burgerBtn");
  const navLinks = document.getElementById("navLinks");
  if (burger && navLinks) 
    {
    burger.addEventListener("click", () => navLinks.classList.toggle("open"));
    document.querySelectorAll(".nav-link, .cart-icon").forEach(el => 
      {
      el.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }
});
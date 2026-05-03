function getTypeName(type) 
{
  const types = 
  {
    sport: "Спорт",
    cruiser: "Круизер",
    enduro: "Эндуро",
    naked: "Naked",
    adventure: "Adventure",
    touring: "Туринг",
    retro: "Ретро"
  };
  return types[type] || type;
}
function getBadge(type) 
{
  const badges = 
  {
    sport: "Спорт",
    cruiser: "Круизер",
    enduro: "Эндуро",
    naked: "Naked",
    adventure: "Adventure",
    touring: "Туринг",
    retro: "Ретро"
  };
  return badges[type] || type;
}
function renderCatalog() 
{
  const container = document.getElementById("catalogGrid");
  if (!container) return;
  container.innerHTML = bikes
    .map(
      (bike) => `
      <div class="product-card">
        <div class="product-img">
          <div class="product-badge">${getBadge(bike.type)}</div>
          <img src="${bike.image}" alt="${bike.name}" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <div class="product-body">
          <h3>${bike.name}</h3>
          <div class="product-price">${bike.price.toLocaleString()} $</div>
          <div>${bike.cc} cc • ${getTypeName(bike.type)}</div>
          <div class="product-specs">
            <span><i class="fas fa-gas-pump"></i> ${bike.fuel} л</span>
            <span><i class="fas fa-weight"></i> ${bike.weight} кг</span>
            <span><i class="fas fa-arrow-up"></i> ${bike.seatHeight} мм</span>
            <span><i class="fas fa-shield-alt"></i> ${bike.abs === 'yes' ? 'ABS' : 'Без ABS'}</span>
          </div>
          <div class="product-footer">
            <a href="product.html?id=${bike.id}" class="btn-outline" style="text-decoration:none;">Подробнее</a>
            <button class="btn-icon add-to-cart" data-id="${bike.id}"><i class="fas fa-cart-plus"></i> Купить</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
  document.querySelectorAll(".add-to-cart").forEach((btn) => 
    {
    btn.addEventListener("click", (e) => 
      {
      const id = parseInt(btn.dataset.id);
      const bike = bikes.find((b) => b.id === id);
      if (bike) addToCart(bike);
    });
  });
}
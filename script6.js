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
function renderProduct() 
{
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const bike = bikes.find(b => b.id === id);
  const container = document.getElementById("productDetailContainer");
  if (!container) return;
  if (!bike) 
  {
    container.innerHTML = "<div style='text-align:center; padding:40px;'>Товар не найден</div>";
    return;
  }
  const absText = bike.abs === 'yes' ? 'Есть' : 'Нет';
  const specsHtml = `
    <div><strong>Двигатель</strong><br>${bike.cc} cc, ${bike.hp} л.с.</div>
    <div><strong>Тип</strong><br>${getTypeName(bike.type)}</div>
    <div><strong>Расход</strong><br>${bike.fuel} л/100км</div>
    <div><strong>Вес</strong><br>${bike.weight} кг</div>
    <div><strong>Высота по седлу</strong><br>${bike.seatHeight} мм</div>
    <div><strong>ABS</strong><br>${absText}</div>
  `;
  container.innerHTML = `
    <div class="detail-gallery">
      <div class="detail-slider">
        <img src="${bike.image}" alt="${bike.name}" style="width:100%; height:100%; object-fit:cover;">
      </div>
    </div>
    <div class="detail-info">
      <h2 style="font-size:2rem;">${bike.name}</h2>
      <div class="product-price">${bike.price.toLocaleString()} $</div>
      <div class="detail-specs">
        ${specsHtml}
      </div>
      <button class="cart-add-btn" id="detailAddCart">Добавить в корзину →</button>
    </div>
  `;
  document.getElementById("detailAddCart")?.addEventListener("click", () => addToCart(bike));
}
let reviews = [];
function loadReviews() 
{
  reviews = 
  [
    { id: 1, name: "Артем", rating: 5, text: "SHARMAX GP RS 601 Ultra — это просто ракета! Отличная управляемость, мощный мотор. Лучшая покупка года.", date: "2025-02-10" },
    { id: 2, name: "Елена", rating: 5, text: "Harley-Davidson Breakout 117 звучит как американская мечта. Комфортный круизер, стильный дизайн. Очень довольна!", date: "2025-02-15" },
    { id: 3, name: "Дмитрий", rating: 5, text: "Yamaha MT-09 SP — лучший нейкед для города. Двигатель 890 кубов даёт потрясающую динамику. Рекомендую!", date: "2025-02-20" }
  ];
  saveReviews();
}
function saveReviews() 
{
  localStorage.setItem("motodriveReviews", JSON.stringify(reviews));
}
function renderAllReviews() 
{
  const container = document.getElementById("allReviewsGrid");
  if (!container) return;
  if (reviews.length === 0) 
  {
    container.innerHTML = `<div style="text-align:center; padding:40px;">Пока нет отзывов. Будьте первым!</div>`;
    return;
  }
  container.innerHTML = reviews
    .map(
      (rev) => `
      <div class="review-card">
        <div class="review-stars">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</div>
        <p>${rev.text}</p>
        <div class="review-author">— ${rev.name}</div>
        <div style="font-size:0.7rem;">${rev.date}</div>
      </div>
    `
    )
    .join("");
}
function addReview(name, rating, text) 
{
  reviews.unshift({
    id: Date.now(),
    name,
    rating,
    text,
    date: new Date().toISOString().slice(0, 10),
  });
  saveReviews();
  renderAllReviews();
  showToast("Спасибо! Ваш отзыв добавлен.");
}
document.addEventListener("DOMContentLoaded", () => 
  {
  loadReviews();
  renderAllReviews();
  let selectedRating = 5;
  const ratingStars = document.querySelectorAll(".rating-star");
  ratingStars.forEach(star => 
    {
    star.addEventListener("click", () => 
      {
      selectedRating = parseInt(star.dataset.rating);
      ratingStars.forEach(s => s.classList.remove("active"));
      for (let i = 0; i < selectedRating; i++) ratingStars[i].classList.add("active");
    });
  });
  if (ratingStars[4]) ratingStars[4].classList.add("active");
  const submitBtn = document.getElementById("submitReviewBtn");
  if (submitBtn) 
    {
    submitBtn.addEventListener("click", () => 
      {
      const name = document.getElementById("reviewName")?.value.trim();
      const text = document.getElementById("reviewText")?.value.trim();
      const fb = document.getElementById("reviewFeedback");
      if (!name) 
      {
        fb.innerHTML = "<span style='color:var(--accent);'>Введите имя</span>";
      } 
      else if (!text || text.length < 10) 
      {
        fb.innerHTML = "<span style='color:var(--accent);'>Отзыв должен быть не менее 10 символов</span>";
      } 
      else  
      {
        addReview(name, selectedRating, text);
        document.getElementById("reviewName").value = "";
        document.getElementById("reviewText").value = "";
        fb.innerHTML = "<span style='color:var(--success);'>Отзыв добавлен!</span>";
        setTimeout(() => (fb.innerHTML = ""), 3000);
      }
    });
  }
});
import { products } from "./products.js";

function drawFavData() {
  //array from local storage(favorites)
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  let allProducts = [];
  let slideContent = "";
  const itemsPerSlide = 3;

  for (let i = 0; i < favorites.length; i++) {
    const favoriteId = favorites[i];
    const item = products.find((product) => product.id === favoriteId);
    if (item) {
      const heartIconClass = "fas";

      slideContent += `
        <div class=" col-4 ">
          <div class="card border border-info pt-3">
            <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height: 150px;">
            <div class="row align-items-center">
              <div class="product-itm-desc card-body pb-2 pl-4 col-md-9">
                <p class="card-title">Product: ${item.title}.</p>
                <p class="card-text">Category: ${item.category}.</p>
              </div>
              <div class="product-item-action  col-md-3 pt-3">
                <i id="fav-${item.id}" class="${heartIconClass} fa-heart" onClick="deleteFromFavorites(${item.id})"></i>
              </div>
            </div>
          </div>
        </div>
      `;

      if ((i + 1) % itemsPerSlide === 0 || i === favorites.length - 1) {
        allProducts.push(`
          <div class="carousel-item ${
            allProducts.length === 0 ? "active" : ""
          }">
            <div class="row">${slideContent}</div>
          </div>
        `);

        slideContent = "";
      }
    }
  }

  const carouselInner = document.querySelector(".carousel-inner");

  carouselInner.innerHTML = allProducts.join("");
}
drawFavData();

function deleteFromFavorites(id) {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  var heartIcon = document.getElementById(`fav-${id}`);
  heartIcon.classList.remove("fas");
  heartIcon.classList.add("far");

  const index = favorites.indexOf(id);
  if (index !== -1) {
    favorites.splice(index, 1);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  drawFavData();
}
window.deleteFromFavorites = deleteFromFavorites;

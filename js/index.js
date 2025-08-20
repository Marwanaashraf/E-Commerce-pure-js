import { products } from "./products.js";
//no Internet code
let noInternet = document.querySelector(".noInternet");
window.onload = function () {
  if (window.navigator.onLine) {
    noInternet.style.display = "none";
  } else {
    noInternet.style.display = "block";
  }
};

window.addEventListener("online", function () {
  noInternet.style.display = "none";
});

window.addEventListener("offline", function () {
  noInternet.style.display = "block";
});
// -------------------------------------------------------------------------------------------------------------------
let allProducts = document.querySelector(".products");
export function displayProducts(productsData = products) {
  let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));
  let displayProducts = productsData.map((item) => {
    let isFavorite = checkFavorite(item.id);
    let heartIconClass = isFavorite ? "fas" : "far";
    let heightImage;
    switch (item.category) {
      case "phone":
        heightImage = "330px";
        break;

      case "smart watch":
        heightImage = "240px";
        break;
      default:
        heightImage = "200px";
        break;
    }

    return `
            <div class="product-item col-xxl-3 col-lg-4 col-sm-6 mb-4 p-4">
                <div class="card border border-info pt-3">
                    <img class="product-item-img card-img-top m-auto" src="${
                      item.imageURL
                    }" alt="Card image" style="width:80%; height:${heightImage};">
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title">Product: ${item.title}.</p>
                        <p class="card-text">Category :${item.category}.</p>
                        <p class="color">Color: ${item.color}.</p>
                        <p class="card-price">Price: <span> <del>${
                          item.price
                        } EGP</del> ${item.salePrice} EGP</span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between pr-4 pl-4">
                    ${
                      productsInCart?.data.findIndex(
                        (ele) => ele.id === item.id
                      ) === -1 || !productsInCart
                        ?  ` <button
                          id="add-btn-${item.id}"
                          class="AddToCartBtn btn btn-primary mb-2"
                          onClick="addTOCartEvent(${item.id})"
                        >
                          Add To Cart
                        </button>`
                        :` <button
                          id="remove-btn-${item.id}"
                          class="RemoveFromCartBtn btn btn-danger mb-2"
                          onClick="removeFromCart(${item.id})"
                        >
                          Remove From Cart
                        </button>`
                    }
                        <i id="fav-${item.id}" onClick="addFav(${
      item.id
    })" class="${heartIconClass} fa-heart"></i>
                    </div>
                </div>
            </div>
        `;
  });

  allProducts.innerHTML = displayProducts.join("");
}
displayProducts();
// --------------------------------------------------------------------------
function checkFavorite(itemId) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  let isFavorite = favorites.includes(itemId);

  return isFavorite;
  // return false;
}
function addFav(id) {
  if (localStorage.getItem("user")) {
    let heartIcon = document.getElementById(`fav-${id}`);
    if (heartIcon.classList.contains("far")) {
      heartIcon.classList.remove("far");
      heartIcon.classList.add("fas");
      addToFavorites(id);
    } else {
      heartIcon.classList.remove("fas");
      heartIcon.classList.add("far");
      removeFromFavorites(id);
    }
  } else {
    window.location = "login.html";
  }
}
window.addFav = addFav;
function addToFavorites(itemId) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  console.log(favorites);
  if (!favorites.includes(itemId)) {
    favorites.push(itemId);
  }
  // console.log(favorites);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function removeFromFavorites(itemId) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  // console.log(favorites);
  let index = favorites.indexOf(itemId);
  if (index !== -1) {
    favorites.splice(index, 1);
  }
  // console.log(favorites);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

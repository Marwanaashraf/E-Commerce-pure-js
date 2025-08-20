//cartPage
let cartProducts = document.querySelector(".products-cart");
let totalPrice = document.querySelector(".total-price");
if (!localStorage.getItem("productsInCart")) {
  const productsInCart = { data: [], totalPrice: 0 };
  localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
}
function drawProductsCart() {
  let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));

  const productsHTML = productsInCart.data.map((item) => {
    return `
      <div id="product-${item.id}" class="product-item col-lg-6 mb-4">
        <div class="card border border-info">
          <div class="row">
            <div class="col-md-4">
              <img 
                class="product-item-img card-img-top ml-3 mt-4" 
                src="${item.imageURL}" 
                alt="${item.title}"
              >
            </div>
            <div class="col-md-8">
              <div class="product-item-desc card-body pb-0">
                <p class="card-title">Product: ${item.title}</p>
                <p class="card-text">Category: ${item.category}</p>
                <p class="color">Color: ${item.color}</p>
                <p class="card-price">
                  Price: 
                  <span>
                    <del>${item.price}</del> EGP ${item.salePrice}
                  </span>
                </p>
                <button 
                  id="remove-btn-${item.id}" 
                  class="RemoveFromCartBtn btn btn-danger mb-2 d-inline-block"
                  onClick="removeInCart(${item.id})"
                >
                  Remove From Cart
                </button>
              </div>

              <div class="product-item-action d-flex justify-content-between align-items-center pr-4 pl-3 pb-2">
                <span 
                  class="text-danger mins p-0 m-0" 
                  style="font-size: 30px; cursor: pointer;" 
                  onClick="minusQuantity(${item.id}, ${item.salePrice})"
                >
                  -
                </span>

                <div 
                  class="text-primary" 
                  style="font-size: 25px" 
                  id="quantity-${item.id}"
                >
                  ${item.quantity}
                </div>

                <span 
                  class="text-success pls p-0 m-0" 
                  style="font-size: 30px; cursor: pointer;" 
                  onClick="plusQuantity(${item.id}, ${item.salePrice})"
                >
                  +
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  });
  if (productsInCart.data.length == 0) {
    cartProducts.innerHTML = `<div class="col-12">
    <h3 class="text-dark fw-medium">Cart is Empty</h3>
    </div>`;
  } else {
    cartProducts.innerHTML = productsHTML.join("");
  }

  totalPrice.innerHTML = productsInCart.totalPrice;
}
drawProductsCart();
//increase specific product
function plusQuantity(id, salePrice) {
  //get array
  let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));
  //find product
  let findIndex = productsInCart.data.findIndex((ele) => ele.id === id);
  if (findIndex !== -1) {
    //increase quantity
    productsInCart.data[findIndex].quantity += 1;
    //increase totalPrice
    productsInCart.totalPrice += Number(salePrice);
    //store New productsInCart
    localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
    //display New productsInCart
    drawProductsCart();
    //display New totalPrice
    totalPrice.innerHTML = productsInCart.totalPrice;
  }
}
window.plusQuantity = plusQuantity;
//decrease specific product
function minusQuantity(id, salePrice) {
  //get array
  let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));
  //find product
  let findIndex = productsInCart.data.findIndex((ele) => ele.id === id);
  if (productsInCart.data[findIndex].quantity !== 1) {
    //dicrease quantity
    productsInCart.data[findIndex].quantity -= 1;
    //dicrease totalPrice
    productsInCart.totalPrice -= Number(salePrice);
    //store New productsInCart
    localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
    //display New totalPrice
    totalPrice.innerHTML = productsInCart.totalPrice;
    drawProductsCart();

  } else {
    removeInCart(id);
    drawProductsCart();
  }
}
window.minusQuantity = minusQuantity;
//remove product
function removeInCart(id) {
  if (localStorage.getItem("user")) {
    let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));
    let findIndex = productsInCart.data.findIndex((ele) => ele.id === id);
    let findProduct = productsInCart.data.find((ele) => ele.id === id);
    if (findIndex !== -1) {
      //delete in localStorage
      productsInCart.totalPrice -= findProduct.quantity * findProduct.salePrice;
      productsInCart.data.splice(findIndex, 1);
      localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
      //display data
      drawProductsCart();
    }
  }
}
window.removeInCart = removeInCart;

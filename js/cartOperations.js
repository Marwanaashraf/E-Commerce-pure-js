//<<<<<<<<<<<<<<<<<<<<Cart>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
import { products } from "./products.js";
import { displayProducts } from "./index.js";
//cartCount
let badge = document.querySelector(".badge");
//display cart in header
let buyProudect = document.querySelector(".buyProudect");
//totalPrice
let totalPrice = document.querySelector(".total .totalPrice");
let shoppingCartIcon = document.querySelector(".shoppingCart");
let cartsProudect = document.querySelector(".cartsProudect");
let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));

if (!localStorage.getItem("productsInCart")) {
  const productsInCart = { data: [], totalPrice: 0 };
  localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
} else {
  drawBuyProudect();
  totalPrice.innerHTML = productsInCart.totalPrice;
  badge.innerHTML = productsInCart.data.length;
}
//display in cart
function drawBuyProudect() {
  let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));
  let products = productsInCart.data.map((item) => {
    return `<div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
        <span class="col-6">${item.title}</span>
        <span class="col-2" id="quantity-${item.id}">${item.quantity}</span>
        <span class="text-danger mins col-2" onClick="mins(${item.id},${item.salePrice})">-</span>
        <span class="text-success pls col-2" onClick="pls(${item.id},${item.salePrice})">+</span>
      </div>`;
  });

  buyProudect.innerHTML = products.join("");
}
//increase specific product
function pls(id, salePrice) {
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
    drawBuyProudect();
    //display New totalPrice
    totalPrice.innerHTML = productsInCart.totalPrice;
  }
  openCart();
}
window.pls = pls;
//decrease specific product
function mins(id, salePrice) {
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
    //display New productsInCart
    drawBuyProudect();
    //display New totalPrice
    totalPrice.innerHTML = productsInCart.totalPrice;
  } else {
    removeFromCart(id);
    displayProducts();
  }
  openCart();
}
window.mins = mins;
//remove product
function removeFromCart(id) {
  if (localStorage.getItem("user")) {
    let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));
    let findIndex = productsInCart.data.findIndex((ele) => ele.id === id);
    let findProduct = productsInCart.data.find((ele) => ele.id === id);
    if (findIndex !== -1) {
      //delete in localStorage
      productsInCart.totalPrice -= findProduct.quantity * findProduct.salePrice;
      productsInCart.data.splice(findIndex, 1);
      localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
      //countOfCart
      badge.innerHTML = `${productsInCart.data.length}`;
      //totlPriceInCart
      totalPrice.innerHTML = productsInCart.totalPrice;
      //display data
      drawBuyProudect();
      displayProducts();
    }
  } else {
    window.location = "login.html";
  }
}
window.removeFromCart = removeFromCart;
//add product
function addTOCartEvent(id) {
  if (localStorage.getItem("user")) {
    let productData = products.find((ele) => ele.id === id);
    if (productData) {
      //quantity
      productData.quantity = 1;
      //add in array
      let productsInCart = JSON.parse(localStorage.getItem("productsInCart"));
      productsInCart.data.push(productData);
      //totalPrice
      productsInCart.totalPrice += Number(productData.salePrice);

      // //set New Cart
      localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
      //display data
      drawBuyProudect();
      //countOfCart
      badge.innerHTML = `${productsInCart.data.length}`;
      //totlPriceInCart
      totalPrice.innerHTML = productsInCart.totalPrice;
      //display products
      displayProducts();
    }
  } else {
    window.location = "login.html";
  }
}
window.addTOCartEvent = addTOCartEvent;
//cart in header
shoppingCartIcon.addEventListener("click", openCart);
function openCart() {
  if (cartsProudect.style.display == "block") {
    cartsProudect.style.display = "none";
  } else {
    cartsProudect.style.display = "block";
  }
}

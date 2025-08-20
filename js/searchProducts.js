import { products } from "./products.js";
import { displayProducts } from "./index.js";
//>>>>variables
//search input
let search = document.getElementById("search");
//search select
let searchOption = document.getElementById("searchOption");
//type of search
let modeSearch = "title";
//display products
let allProducts = document.querySelector(".products");

//-------------------------------------------------------

//search(select by title or category)
searchOption.addEventListener("change", function (e) {
  //selectValue => searchTittle,searchCategory
  let selectedValue = e.target.value;
  //title
  if (selectedValue === "searchTittle") {
    modeSearch = "title";
  }
  //category
  else if (selectedValue === "searchCategory") {
    modeSearch = "category";
  }
  search.placeholder = `search by ${modeSearch}`;
  search.focus();
  search.value = "";
});
// search(input)
search.addEventListener("keyup", (e) => {
  searchData(e.target.value);
});
function searchData(value) {
  //filter products
  let filteredProducts = products.filter((item) => {
    if (modeSearch === "title") {
      return item.title.toLowerCase().includes(value.toLowerCase());
    } else if (modeSearch === "category") {
      return item.category.toLowerCase().includes(value.toLowerCase());
    }
  });
  //not found products
  if (filteredProducts.length == 0) {
    allProducts.innerHTML = `<div class="col-12">
            <h4 class="fs-5">Not Found Products contain "<span class="text-danger">${value}</span>"</h4>
          </div>`;
  }
  //found products
  else {
    displayProducts(filteredProducts);
  }
}

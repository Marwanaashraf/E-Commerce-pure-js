//>>> cart, logout
let userInfo = document.querySelector("#userInfo");
//welcome user
let user = document.querySelector("#user");
//>>> signup and login
let links = document.querySelector("#links");
//userData
let userData = JSON.parse(localStorage.getItem("user"));

if (localStorage.getItem("user")) {
  links.remove(); // signin,signup
  user.style.display = "block";
  userInfo.style.display = "flex";
  user.innerHTML = "Welcome " + userData.userName;
}
//logout
let logOutBtn = document.querySelector("#logOut");
logOutBtn.addEventListener("click", logOut);
function logOut() {
  localStorage.clear();
  window.location.href = 'login.html';

}

//inputs
let userName = document.querySelector("#userName");
let password = document.querySelector("#password");
//submit btn
let signInBtn = document.querySelector("#signIn");
//userData
let user = JSON.parse(localStorage.getItem("user"));

//error Message
let errorMsg = document.querySelector("#errMsg");
let errorAlert = document.querySelector("#errAlert");

window.onload = function () {
  userName.focus();
};

signInBtn.addEventListener("click", function (e) {
  e.preventDefault();
  //not found user
   if (userName.value === "" || password.value === "") {
    //show alert contain errMsg
    errorAlert.classList.replace("d-none", "d-block");
    errorMsg.innerHTML = "please Fill The Empty";
  }else if (!user) {
    errorAlert.classList.replace("d-none", "d-block");
    errorMsg.innerHTML = `not user found "<span class="text-danger">${userName.value}</span>"`;
  } else {
    if (user.userName === userName.value && user.password === password.value) {
      //hide alert
      errorAlert.classList.replace("d-block", "d-none");
      //navigate home
      setTimeout(() => {
        window.location = "index.html";
      }, 200);
    } else {
      errorAlert.classList.replace("d-none", "d-block");
      errorMsg.innerHTML = "Invalid credentials";
    }
  }
});

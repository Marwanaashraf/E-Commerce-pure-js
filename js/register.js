//inputs
let userName = document.querySelector("#userName");
let password = document.querySelector("#password");
let email = document.querySelector("#email");
//submit btn
let signUPBtn = document.querySelector("#signUP");
//error Message
let errorMsg = document.querySelector("#errMsg");
let errorAlert = document.querySelector("#errAlert");

window.onload = function () {
  userName.focus();
};

signUPBtn.addEventListener("click", function (e) {
    //userData
  let user = {
    userName: userName.value,
    password: password.value,
    email: email.value,
  };
  e.preventDefault();   
  //inputs empty
  if (userName.value === "" || password.value === "" || email.value === "") {
    //show alert contain err msg
    errorAlert.classList.replace("d-none", "d-block");
    errorMsg.innerHTML = "please Fill The Empty";
  } else {
    //hide alert
    errorAlert.classList.replace("d-block", "d-none");

    localStorage.setItem("user", JSON.stringify(user));

    setTimeout(() => {
      window.location = "login.html";
    }, 200);
  }
});

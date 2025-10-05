let loginBtn = document.getElementById("login");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let message = document.getElementById("all");

loginBtn.addEventListener("click", function () {
  if (emailInput.value.length == 0 || passwordInput.value.length == 0) {
    message.innerHTML = "All inputs is required";
  } else {
    login();
  }
});

function login() {
  let allUsers = JSON.parse(localStorage.getItem("user")) || [];
  let flag = false;
  for (let i = 0; i < allUsers.length; i++) {
    if (
      allUsers[i].email === emailInput.value &&
      allUsers[i].password === passwordInput.value
    ) {
      localStorage.setItem("username", allUsers[i].name);
      window.location.href = "home.html";
      flag = true;
      return;
    }

    message.innerHTML = "incorrect email or password";
  }
}

let element = document.querySelector("h2");
let username = localStorage.getItem("username");
if (!username) {
  window.location.href = "index.html";
}
let logBtn = document.getElementById("signout");
if (username) {
  element.innerHTML = `welcome ${username}`;
}

logBtn.addEventListener("click", function () {
  localStorage.removeItem("username");
  logout();
});

function logout() {
  window.location.href = "index.html";
}

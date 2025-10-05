let signupBtn = document.getElementById("signup");
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let nameMassege = document.getElementById("nameMsg");
let emailMassege = document.getElementById("emailMsg");
let passwordMassege = document.getElementById("passwordMsg");
let message = document.getElementById("all");
let done = document.getElementById("done");

let allUsers = [];

if (localStorage.getItem("user")) {
  allUsers = JSON.parse(localStorage.getItem("user"));
}

signupBtn.addEventListener("click", function () {
  if (
    nameInput.value.length == 0 ||
    emailInput.value.length == 0 ||
    passwordInput.value.length == 0
  ) {
    message.innerHTML = "All Inputs Is Required";
  } else {
    createUser();
  }
});

function createUser() {
  if (
    validation(nameInput, nameMassege) &&
    validation(emailInput, emailMassege) &&
    validation(passwordInput, passwordMassege)
  ) {
    let user = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      password: passwordInput.value,
    };
    for (let i = 0; i < allUsers.length; i++) {
      if (allUsers[i].email === user.email) {
        message.classList.remove("d-none");
        done.classList.add("d-none");
        message.innerHTML = "Email Already Exists";
        return;
      }
    }
    allUsers.push(user);
    localStorage.setItem("user", JSON.stringify(allUsers));
    message.classList.add("d-none");
    done.classList.remove("d-none");
    done.innerHTML = "Account Created successfully";
    clearInputs();
  }
}

function clearInputs() {
  nameInput.value = null;
  emailInput.value = null;
  passwordInput.value = null;
}

function validation(element, msgId) {
  var text = element.value.trim();
  let msg = msgId;
  let regex = {
    name: /^[a-zA-Z]{3,20}$/,
    email: /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,6}$/,
    password: /^.{6,}$/,
  };
  if (regex[element.id].test(text)) {
    msgId.classList.add("d-none");
    return true;
  } else {
    msgId.classList.remove("d-none");
    return false;
  }
}

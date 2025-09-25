class User {
  constructor(firstName, lastName, email, password) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.userName = firstName + lastName;
    this.email = email;
    this.password = password;
  }
}

let usersList = JSON.parse(localStorage.getItem("sign")) || [];
var message = document.getElementById("message");
var signUpDiv = document.getElementById("sign-up");
var logInDiv = document.getElementById("log-in");

function saveToLocalStorage() {
  localStorage.setItem("sign", JSON.stringify(usersList));
}

// Sign Up
function signUp(event) {
  event.preventDefault();

  let firstName = document.getElementById("first-name").value.trim();
  let lastName = document.getElementById("last-name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let existingUser = usersList.find(user => user.email === email);
  if (existingUser) {
    message.style.color = "red";
    message.textContent = "This email is already registered!";
    return;
  }

  let user = new User(firstName, lastName, email, password);
  usersList.push(user);
  saveToLocalStorage();


  signUpDiv.classList.add("hidden");
  logInDiv.classList.remove("hidden");

  message.style.color = "green";
  message.textContent = "Sign Up Successful! Please Log In.";
}

// Log In
function logIn(event) {
  event.preventDefault();

  let email = document.getElementById("login-email").value.trim();
  let password = document.getElementById("login-password").value.trim();

  let foundUser = usersList.find(user => user.email === email && user.password === password);

  if (foundUser) {
    message.style.color = "green";
    message.textContent = `Welcome, ${foundUser.firstName} ${foundUser.lastName}! 🎉`;
  } else {
    message.style.color = "red";
    message.textContent = "Invalid email or password!";
  }
}

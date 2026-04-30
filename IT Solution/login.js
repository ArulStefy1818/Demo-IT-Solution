const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginSection = document.getElementById("loginSection");
const signupSection = document.getElementById("signupSection");

/* TAB SWITCH */
function showLogin() {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");

  loginSection.classList.add("active");
  signupSection.classList.remove("active");
}

function showSignup() {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");

  signupSection.classList.add("active");
  loginSection.classList.remove("active");
}

loginTab.addEventListener("click", showLogin);
signupTab.addEventListener("click", showSignup);

/* SIGNUP */
function signup() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!name || !email || !password || !confirmPassword) {
    alert("Please fill in all signup fields.");
    return;
  }

  if (password.length < 8) {
    alert("Password must be at least 8 characters long.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  // Save account in localStorage (demo)
  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  alert("Account Created Successfully! Now login to continue.");

  // 👉 MOVE TO LOGIN TAB (NOT DASHBOARD)
  showLogin();

  // Optional: auto-fill email in login
  document.getElementById("loginEmail").value = email;
}

/* LOGIN */
function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const savedEmail = localStorage.getItem("userEmail");
  const savedPassword = localStorage.getItem("userPassword");

  if (!email || !password) {
    alert("Please fill in all login fields.");
    return;
  }

  // 👉 check if account exists first
  if (!savedEmail || !savedPassword) {
    alert("Please create an account first!");
    showSignup();
    return;
  }

  if (email === savedEmail && password === savedPassword) {
    alert("Login Successful!");

    localStorage.setItem("loggedUser", localStorage.getItem("userName"));
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid email or password.");
  }
}

function goHome() {
  window.location.href = "index.html"; // change to your home page file name
}


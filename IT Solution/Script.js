fetch("header.html")
.then(res => res.text())
.then(data => document.getElementById("header").innerHTML = data);

// function toggleMenu() {
//     const nav = document.getElementById("navLinks");
//     nav.classList.toggle("active");
// }

// MOBILE MENU
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
}

//
const aboutLines = document.querySelectorAll(".about-line");

window.addEventListener("scroll", () => {
    aboutLines.forEach((line, index) => {
        const top = line.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            setTimeout(() => {
                line.classList.add("show");
            }, index * 200); // one by one animation
        }
    });
});


/* ================= CLIENT SUCCESS STORY SCROLL ANIMATION ================= */
document.addEventListener("DOMContentLoaded", function () {
    const testimonialCards = document.querySelectorAll(".testimonial-card");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        },
        {
            threshold: 0.2
        }
    );

    testimonialCards.forEach((card) => {
        observer.observe(card);
    });
});



/* ================= SIDEBAR TOGGLE ================= */
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
}

/* Close sidebar when clicking a menu item */
document.querySelectorAll(".sidebar-menu a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("sidebar").classList.remove("active");
        document.getElementById("sidebarOverlay").classList.remove("active");
    });
});


// Load Footer
fetch("footer.html")
.then(res => res.text())
.then(data => document.getElementById("footer").innerHTML = data);

const cards = document.querySelectorAll(".card1");

function revealCards() {
    const trigger = window.innerHeight * 0.85;

    cards.forEach((card, index) => {
        const top = card.getBoundingClientRect().top;

        if (top < trigger) {
            setTimeout(() => {
                card.classList.add("show");
            }, index * 200); // delay for one-by-one
        }
    });
}

// Advantages

const advCards = document.querySelectorAll(".adv-card");
const advTitle = document.querySelector(".adv-title");

window.addEventListener("scroll", () => {

    // TITLE
    if (advTitle) {
        const top = advTitle.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            advTitle.classList.add("show");
        }
    }

    // CARDS
    advCards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            card.classList.add("show");
        }
    });

});

const advSubtitle = document.querySelector(".adv-subtitle");

window.addEventListener("scroll", () => {
    if (advSubtitle) {
        const top = advSubtitle.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            advSubtitle.classList.add("show");
        }
    }
});


window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

// EVENTS
window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

function toggleMenu() {
    document.getElementById("menuList").classList.toggle("show");
}

function initMenu() {
    const menuIcon = document.querySelector(".menu-icon");
    const navLinks = document.querySelector(".link");

    if (!menuIcon || !navLinks) return;

    menuIcon.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Close when clicking link
    document.querySelectorAll(".link a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
        if (!navLinks.contains(e.target) && !menuIcon.contains(e.target)) {
            navLinks.classList.remove("active");
        }
    });

    // Reset on resize
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove("active");
        }
    });
}


//Message Form 
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const msg = document.getElementById("formMsg");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            showMessage("Please enter your name!", "error");
            return;
        }

        
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

        if (!email.match(emailPattern)) {
            showMessage("Enter a valid email address!", "error");
            return;
        }

        
        showMessage("Message sent successfully!", "success");
        alert("Message sent successfully")

        form.reset();
    });

    function showMessage(text, type) {
        msg.style.display = "block";
        msg.className = type;
        msg.innerText = text;

        // Auto hide after 3 sec
        setTimeout(() => {
            msg.style.display = "none";
        }, 3000);
    }

});


 
function openLogin() {
  document.getElementById("loginBox").classList.add("active");
}

// close popup
 
function signupUser(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let msg = document.getElementById("msg");

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // empty check
  if (name === "" || email === "" || password === "") {
    msg.style.color = "red";
    msg.innerText = "Please fill all fields";
    alert("Please fill all fields");
    return;
  }

  // email validation
  if (!emailPattern.test(email)) {
    msg.style.color = "red";
    msg.innerText = "Invalid email format";
    alert("Enter valid email (example@gmail.com)");
    return;
  }

  // password rule
  if (password.length < 8) {
    msg.style.color = "red";
    msg.innerText = "Password must be at least 8 characters";
    alert("Password must be at least 8 characters");
    return;
  }

  // success
  msg.style.color = "green";
  msg.innerText = "Sign Up Successful";

  alert("Account created successfully!");

  // redirect to login page
  window.location.href = "login.html";
}


// SCROLL REVEAL ANIMATION
window.addEventListener("load", () => {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {
    element.classList.add("active");
  });
});


// ================= LOGIN PAGE ONLY =================
// Use this clean code only for login page
// ================= LOGIN FORM EMPTY FIELD VALIDATION =================

// ================= FIX LOGIN PAGE JS =================
// Add ONLY this login section at the BOTTOM of Script.js
// Your current code breaks because login elements may not exist on every page

document.addEventListener("DOMContentLoaded", function () {

    // LOGIN PAGE ELEMENTS
    const loginForm = document.getElementById("loginForm");
    const emailField = document.getElementById("email");
    const passwordField = document.getElementById("password");
    const msg = document.getElementById("msg");
    const togglePassword = document.getElementById("togglePassword");

    // STOP if not on login page
    if (!loginForm || !emailField || !passwordField || !msg) {
        return;
    }

    // ================= LOGIN SUBMIT =================
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let email = emailField.value.trim();
        let password = passwordField.value.trim();

        // EMPTY CHECK
        if (email === "" || password === "") {
            msg.innerText = "Please fill all fields";
            msg.style.color = "red";
            alert("Please fill all fields");
            return;
        }

        // SUCCESS
        msg.innerText = "Login Successful!";
        msg.style.color = "green";
        alert("Login Successful!");

        // OPTIONAL RESET
        // loginForm.reset();
    });

    // ================= PASSWORD TOGGLE =================
    if (togglePassword) {
        togglePassword.addEventListener("click", function () {

            if (passwordField.type === "password") {
                passwordField.type = "text";
                this.innerHTML = '<i class="fa fa-eye-slash"></i>';
            } else {
                passwordField.type = "password";
                this.innerHTML = '<i class="fa fa-eye"></i>';
            }

        });
    }

});
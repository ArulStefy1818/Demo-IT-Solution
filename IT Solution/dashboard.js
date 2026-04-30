document.addEventListener("DOMContentLoaded", function () {

  // GET USER FROM STORAGE
  const user = localStorage.getItem("loggedUser");

  console.log("Saved user:", user); // DEBUG

  const usernameElement = document.getElementById("username");

  if (usernameElement) {
    usernameElement.innerText = (user && user.trim() !== "") ? user : "Guest";
  }

  // COUNTER ANIMATION
  const counters = document.querySelectorAll(".count");

  counters.forEach(counter => {
    counter.innerText = "0";

    const update = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText;

      const step = target / 50;

      if (current < target) {
        counter.innerText = Math.ceil(current + step);
        setTimeout(update, 30);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });

});
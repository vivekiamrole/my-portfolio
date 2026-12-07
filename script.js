// ===== CONTACT FORM =====
function sendMessage() {
  let name = document.getElementById("contact-name").value;
  let email = document.getElementById("contact-email").value;
  let msg = document.getElementById("contact-msg").value;

  if (name === "" || email === "" || msg === "") {
    document.getElementById("contact-output").innerText =
      "❌ Saare fields bharo!";
    document.getElementById("contact-output").style.color = "#f87171";
    return;
  }

  document.getElementById("contact-output").innerText =
    "✅ Message bhej diya, " + name + "! Main jaldi reply karunga 🚀";
  document.getElementById("contact-output").style.color = "#4ade80";

  document.getElementById("contact-name").value = "";
  document.getElementById("contact-email").value = "";
  document.getElementById("contact-msg").value = "";
}

// ===== SKILL CARDS ANIMATION =====
const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(function (card) {
  card.addEventListener("mouseenter", function () {
    card.style.transform = "translateY(-8px) scale(1.05)";
  });

  card.addEventListener("mouseleave", function () {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// ===== NAVBAR ACTIVE LINK =====
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  sections.forEach(function (section) {
    let top = window.scrollY;
    let offset = section.offsetTop - 80;
    let height = section.offsetHeight;
    let id = section.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach(function (link) {
        link.style.color = "#e2e8f0";
      });
      let activeLink = document.querySelector(
        '.nav-links a[href="#' + id + '"]'
      );
      if (activeLink) {
        activeLink.style.color = "#60a5fa";
      }
    }
  });
});
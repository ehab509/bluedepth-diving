
// BlueDepth Diving - Website interactions

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal elements while scrolling
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("is-visible"));
}

// Current year
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// WhatsApp contact
// IMPORTANT: Replace this demo number with the real center number.
const whatsappNumber = "201000000000";

document.querySelectorAll(".whatsapp-link").forEach(link => {
  const message = link.dataset.message ||
    "مرحباً، أريد الاستفسار عن رحلات BlueDepth Diving.";

  link.href =
    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

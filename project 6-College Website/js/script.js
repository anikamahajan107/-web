// Display current date and time on the home page and portal.

function updateDateTime() {

  const dateElement =
    document.getElementById("currentDateTime") ||
    document.getElementById("portalDateTime");

  if (dateElement) {
    dateElement.textContent = new Date().toLocaleString();
  }
}

updateDateTime();

setInterval(updateDateTime, 1000);


// Show or hide extra college information.

const infoToggle = document.getElementById("infoToggle");

if (infoToggle) {

  infoToggle.addEventListener("click", function () {

    const info = document.getElementById("extraCollegeInfo");

    info.classList.toggle("hidden-info");

    this.textContent =
      info.classList.contains("hidden-info")
        ? "Show More Information"
        : "Show Less Information";
  });
}


// Mobile navigation menu.

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {

  menuToggle.addEventListener("click", function () {

    document.getElementById("navLinks").classList.toggle("show-nav");
  });
}


// Save the theme preference in localStorage.

function applySavedTheme() {

  const darkMode = localStorage.getItem("gcetDarkMode") === "true";

  document.body.classList.toggle("dark-mode", darkMode);

  const button = document.getElementById("themeToggle");

  if (button) {
    button.textContent = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
  }
}

applySavedTheme();


const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

  themeToggle.addEventListener("click", function () {

    const darkMode = !document.body.classList.contains("dark-mode");

    document.body.classList.toggle("dark-mode", darkMode);

    localStorage.setItem("gcetDarkMode", darkMode);

    this.textContent = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
  });
}


// Gallery lightbox: click an image to enlarge it.

document.querySelectorAll(".gallery img").forEach(function (photo) {

  photo.addEventListener("click", function () {

    const modal = document.getElementById("imageModal");

    if (!modal) {
      return;
    }

    document.getElementById("expandedImage").src = this.src;

    document.getElementById("imageCaption").textContent = this.alt;

    modal.classList.add("open");
  });
});


const closeModal = document.getElementById("closeModal");

if (closeModal) {
  closeModal.addEventListener("click", closeImageModal);
}


const imageModal = document.getElementById("imageModal");

if (imageModal) {

  imageModal.addEventListener("click", function (event) {

    if (event.target === imageModal) {
      closeImageModal();
    }
  });
}


function closeImageModal() {

  const modal = document.getElementById("imageModal");

  if (modal) {
    modal.classList.remove("open");
  }
}


// Back-to-top button.

const backToTop = document.getElementById("backToTop");

if (backToTop) {

  backToTop.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
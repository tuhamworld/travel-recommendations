// Mobile menu toggle for about page
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navlinks = document.getElementById("navlinks");

if (mobileMenuBtn && navlinks) {
    mobileMenuBtn.addEventListener("click", () => {
        navlinks.classList.toggle("active");
        mobileMenuBtn.textContent = navlinks.classList.contains("active") ? "✕" : "☰";
    });
}

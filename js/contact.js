const submitBtn = document.querySelector(".submitBtn");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navlinks = document.getElementById("navlinks");

// Mobile menu toggle for contact page
if (mobileMenuBtn && navlinks) {
    mobileMenuBtn.addEventListener("click", () => {
        navlinks.classList.toggle("active");
        mobileMenuBtn.textContent = navlinks.classList.contains("active") ? "✕" : "☰";
    });
}

const handleResults = () => {
  fetch("../api/travel_recommendation.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }

      return response.json(); // Parse JSON data from the response
    })
    .then((data) => {
      console.log(data); // Log the fetched data to the console
    })
    .catch((error) => {
      console.error("There was a problem with the fetch operation:", error);
    });
};

submitBtn.addEventListener('click', (e) => {
  e.preventDefault();
  handleResults();
});
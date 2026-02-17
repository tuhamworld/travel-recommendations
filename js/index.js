const searchInput = document.getElementById("search");
const searchBtn = document.querySelector(".searchBtn");
const resetBtn = document.querySelector(".resetBtn");
const resultsDiv = document.getElementById("result");
const searchIcon = document.querySelector(".search-icon");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navlinks = document.getElementById("navlinks");

// Mobile menu toggle
mobileMenuBtn.addEventListener("click", () => {
  navlinks.classList.toggle("active");
  mobileMenuBtn.textContent = navlinks.classList.contains("active") ? "✕" : "☰";
});

// Keywords
const keywordMap = {
  beach: ["beach", "beaches"],
  temple: ["temple", "temples"],
  country: ["country", "countries"],
  city: ["city", "cities"],
};

// Traveldata

let travelData = {};
fetch("api/travel_recommendation.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok " + response.statusText);
    }
    return response.json(); // Parse JSON data from the response
  })
  .then((data) => {
    travelData = data;
    // console.log(travelData); // Log the fetched data to the console
  })
  .catch((error) => {
    console.error("There was a problem with the fetch operation:", error);
  });

// Displaying Results
function displayResults(items) {
  const resultsDiv = document.getElementById("result");
  resultsDiv.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${item.imageUrl}" class="item-image" />
      <h3 class="item-title">${item.name}</h3>
      <p class="item-description">${item.description}</p>
      <button class="item-btn">Visit</button>
      <hr/>
    `;

    resultsDiv.appendChild(card);
  });
}

// Handling Results
const handleResults = () => {
  const userInput = searchInput.value.trim().toLowerCase();
  const resultsDiv = document.getElementById("result");
  resultsDiv.innerHTML = "";
  let matchedKeyword = null;
  for (let key in keywordMap) {
    if (keywordMap[key].includes(userInput)) {
      matchedKeyword = key;
      break;
    }
  }

  if (matchedKeyword === "beach") {
    displayResults(travelData.beaches);
  } else if (matchedKeyword === "temple") {
    displayResults(travelData.temples);
  } else if (matchedKeyword === "country" || matchedKeyword === "city" ) {
    // For countries, we need to extract cities
    let cityResults = [];

    travelData.countries.forEach((country) => {
      country.cities.forEach((city) => {
        cityResults.push(city);
      });
    });

    displayResults(cityResults);
  } else {
    resultsDiv.innerHTML = "<p>No results found</p>";
  }
};

const clearResults = () => {
  resultsDiv.innerHTML = "";
  searchInput.value = "";
};

searchBtn.addEventListener("click", handleResults);
searchIcon.addEventListener("click", handleResults);
resetBtn.addEventListener("click", clearResults);

// Add Enter key functionality to search input
searchInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    handleResults();
  }
});

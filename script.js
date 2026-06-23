const apiKey = "946a2c3d3be232d2607633aa177a189b";

const cities = [
  "Kochi",
  "Trivandrum",
  "Kozhikode",
  "Thrissur",
  "Kannur",
  "Mumbai",
  "Delhi",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "London",
  "Paris",
  "Berlin",
  "Rome",
  "Dubai",
  "Singapore",
  "Tokyo",
  "Bangkok",
  "Sydney",
  "Toronto",
  "New York",
  "Los Angeles",
  "Chicago",
  "Moscow",
  "Beijing"
];

// Populate suggestions
const suggestionBox = document.getElementById("citySuggestions");

cities.forEach(city => {
  const option = document.createElement("option");
  option.value = city;
  suggestionBox.appendChild(option);
});

// Weather function
async function getWeather() {

  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    console.log(data);

    if (data.cod != 200) {
      throw new Error(data.message);
    }

    document.getElementById("weatherCard").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>

      <img 
        src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"
        alt="Weather Icon"
      >

      <p>🌡 Temperature: ${data.main.temp} °C</p>

      <p>💧 Humidity: ${data.main.humidity}%</p>

      <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>

      <p>☁ Condition: ${data.weather[0].description}</p>
    `;

    saveSearch(data.name);

  } catch (error) {

    console.error(error);

    document.getElementById("weatherCard").innerHTML = `
      <h2>❌ City Not Found</h2>

      <p>Try one of these cities:</p>

      <p>
        Kochi, Mumbai, Delhi, Bengaluru,
        Chennai, London, Paris, Tokyo, Dubai
      </p>
    `;
  }
}

// Quick city buttons
function quickSearch(city) {
  document.getElementById("cityInput").value = city;
  getWeather();
}

// Save recent searches
function saveSearch(city) {

  let history =
    JSON.parse(localStorage.getItem("weatherHistory")) || [];

  if (!history.includes(city)) {
    history.unshift(city);
  }

  history = history.slice(0, 5);

  localStorage.setItem(
    "weatherHistory",
    JSON.stringify(history)
  );

  displayHistory();
}

// Display recent searches
function displayHistory() {

  const history =
    JSON.parse(localStorage.getItem("weatherHistory")) || [];

  const historyList =
    document.getElementById("historyList");

  historyList.innerHTML = "";

  history.forEach(city => {

    const li = document.createElement("li");

    li.textContent = city;

    li.onclick = () => {
      document.getElementById("cityInput").value = city;
      getWeather();
    };

    historyList.appendChild(li);
  });
}

// Load history on startup
displayHistory();

// Search with Enter key
document
  .getElementById("cityInput")
  .addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
      getWeather();
    }

  });
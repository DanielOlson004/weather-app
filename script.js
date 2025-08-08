const apiKey = "005c77c356188b1462b756875f3cd146"; // Replace with your OpenWeather API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

function getWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    console.log(`Fetching weather for: ${city}`);

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => {
            console.log("Raw response object:", response);
            return response.json();
        })
        .then(data => {
            console.log("API returned:", data);

            if (data.cod && data.cod !== 200) {
                alert(`Error: ${data.message}`);
                return;
            }

            document.getElementById("cityName").textContent = data.name;
            document.getElementById("temperature").textContent = `Temperature: ${data.main.temp}°C`;
            document.getElementById("description").textContent = data.weather[0].description;
            document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            weatherResult.classList.remove("hidden");
        })
        .catch(error => {
            console.error("Fetch error:", error);
            alert("Unable to fetch weather data. Check console for details.");
        });
}

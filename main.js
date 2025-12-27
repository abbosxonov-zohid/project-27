const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const iconEl = document.getElementById("icon");
const conditionEl = document.getElementById("condition");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const changeBtn = document.getElementById("changeBtn");

const weatherData = [
    {
        city: "Tashkent",
        temp: "+28°C",
        icon: "☀️",
        condition: "Sunny",
        humidity: "40%",
        wind: "5 km/h",
    },
    {
        city: "London",
        temp: "+18°C",
        icon: "🌧️",
        condition: "Rainy",
        humidity: "70%",
        wind: "10 km/h",
    },
    {
        city: "Tokyo",
        temp: "+22°C",
        icon: "⛅",
        condition: "Cloudy",
        humidity: "55%",
        wind: "7 km/h",
    },
    {
        city: "Dubai",
        temp: "+35°C",
        icon: "🔥",
        condition: "Hot",
        humidity: "30%",
        wind: "6 km/h",
    },
];

changeBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * weatherData.length);
    const data = weatherData[randomIndex];

    cityEl.textContent = data.city;
    tempEl.textContent = data.temp;
    iconEl.textContent = data.icon;
    conditionEl.textContent = data.condition;
    humidityEl.textContent = `Humidity: ${data.humidity}`;
    windEl.textContent = `Wind: ${data.wind}`;
});

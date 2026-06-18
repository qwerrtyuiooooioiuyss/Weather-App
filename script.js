async function getWeather() {
    alert("Button Working!");

    const city = document.getElementById("city").value;

    const apiKey = "5a37d4cd2b8c6f1bf719e4c868e4944b";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();
    const forecastUrl =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

const forecastResponse = await fetch(forecastUrl);
const forecastData = await forecastResponse.json();

console.log(forecastData);
    const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();

     const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

     let forecastHTML = "<h3>5-Day Forecast</h3>";

for(let i = 0; i < 5; i++) {
    const item = forecastData.list[i * 8];

    forecastHTML += `
        <p>
            ${new Date(item.dt_txt).toLocaleDateString()}
            - ${item.main.temp}°C
        </p>
    `;
}

document.getElementById("forecast").innerHTML = forecastHTML;

   document.getElementById("weatherResult").innerHTML = `
    <h2>${data.name}</h2>
    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

    <p>🌡️ Temperature: ${data.main.temp} °C</p>
    <p>🤒 Feels Like: ${data.main.feels_like} °C</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>🌬️ Wind: ${data.wind.speed} m/s</p>
    <p>☁️ Condition: ${data.weather[0].description}</p>
    <p>🌅 Sunrise: ${sunrise}</p>
    <p>🌇 Sunset: ${sunset}</p> 
`;
}

document.getElementById("city").addEventListener("keypress", function(event)
{
    if(event.key==="Enter"){
        getWeather();
    }
});
document.getElementById("dateTime").innerText=new Date().toLocaleString();
document.getElementById("loading").style.display="none";

navigator.geolocation.getCurrentPosition((position)=>{
    const lat=position.coords.latitude;
    const lon=position.coords.longitude;
}
) ;

localStorage.setItem("favouriteCity", city);

let history=JSON.parse(localStorage.getItem("history")) || [];
history.pushState(city);
localStorage.setItem("history",JSON.stringify(history));

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

function saveCity() {
    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Enter a city first");
        return;
    }

    localStorage.setItem("favoriteCity", city);
    alert(city + " saved successfully!");
}


const apiKey = "da03d54534395f946e39bc9d4f9c1c20";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const message = document.getElementById("message");

async function getWeather(city){

    message.textContent = "";
    weatherCard.style.display = "none";

    try{

        message.textContent = "Loading...";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if(!response.ok){

            throw new Error("City not found");

        }

        const data = await response.json();

        message.textContent = "";

        displayWeather(data);

    }

    catch(error){

        weatherCard.style.display = "none";

        message.textContent = error.message;

    }

}

function displayWeather(data){

    weatherCard.style.display = "block";

    weatherCard.innerHTML = `

<h2>${data.name}, ${data.sys.country}</h2>

<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

<h3>${data.weather[0].main}</h3>

<p><strong>Temperature:</strong> ${data.main.temp} °C</p>

<p><strong>Feels Like:</strong> ${data.main.feels_like} °C</p>

<p><strong>Humidity:</strong> ${data.main.humidity}%</p>

<p><strong>Pressure:</strong> ${data.main.pressure} hPa</p>

<p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>

`;

}

searchBtn.addEventListener("click",()=>{

    const city = cityInput.value.trim();

    if(city===""){

        message.textContent="Please enter a city.";

        return;

    }

    getWeather(city);

});

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        searchBtn.click();

    }

});
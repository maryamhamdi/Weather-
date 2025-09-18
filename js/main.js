let currntDay = document.getElementById("currntDay");
let btnSearch = document.getElementById("btn-search");
let BtnSubmit = document.getElementById("submit");

async function getWeather(cunt = "cairo") {
    let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=aa2d6aebeb0948859a794200241812&q=${cunt}&days=3`);
    if (response.ok) {
        let data = await response.json();
        displayCurrent(data.current, data.location);
        displayNext(data.forecast.forecastday, data.location.name);
    }
}

getWeather();

let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function displayCurrent(current, location){
    let date = new Date(current.last_updated);
    currntDay.innerHTML = `
        <div class="day fw-bold">${days[date.getDay()]}</div>
         <div class="date">${monthNames[date.getMonth()]} ${date.getDate()}</div>
        <div class="degree">${current.temp_c}<sup>°C</sup></div>
        <div class="second-image d-flex align-items-center justify-content-center gap-2">
            <img src="https:${current.condition.icon}" width="48">
            <div class="custom">${current.condition.text}</div>
        </div>
        <div class="location mt-2">${location.name}</div>
              <div class="d-flex justify-content-around mt-3 mx-3">
        <span><i class="fa-solid fa-droplet"></i> ${current.humidity}%</span>
        <span><i class="fa-solid fa-wind"></i> ${current.wind_kph} km/h</span>
        <span><i class="fa-solid fa-compass"></i> ${current.wind_dir}</span>
      </div>
    </div>
    `;
}

function displayNext(arr) {
  let temp = '';
  for (let i = 1; i < arr.length; i++) {
    let date = new Date(arr[i].date);
    
    temp += `
      <div class="weather-card p-3 text-center col-md-3">
        <div class="day fw-bold">${days[date.getDay()]}</div>
        <div class="date">${date.getDate()} ${monthNames[date.getMonth()]}</div>
        
        <div class="degree d-flex justify-content-center align-items-center gap-2">
          <span class="num fs-5">${arr[i].day.maxtemp_c}<sup>°C</sup></span>
          <img src="https:${arr[i].day.condition.icon}" alt="">
        </div>
        <p >${arr[i].day.mintemp_c}<sup>°C</sup></p>
        <div class="custom text-info">${arr[i].day.condition.text}</div>
        
        <div class="d-flex justify-content-around mt-3 mx-3">
          <span><i class="fa-solid fa-droplet"></i> ${arr[i].day.avghumidity}%</span>
          <span><i class="fa-solid fa-wind"></i> ${arr[i].day.maxwind_kph} km/h</span>
          <span><i class="fa-solid fa-compass"></i> ${arr[i].hour[12].wind_dir}</span>
        </div>
      </div>
    `;
  }
  document.getElementById("nextday").innerHTML = temp;
}


BtnSubmit.addEventListener("click", function () {
    getWeather(btnSearch.value);
});
btnSearch.addEventListener("input", function () {
    getWeather(btnSearch.value);
});

    function toggleMode() {
      document.body.classList.toggle("dark");
      const btn = document.querySelector(".mode-btn");
      if (document.body.classList.contains("dark")) {
        btn.textContent = "☀️";
      } else {
        btn.textContent = "🌙";
      }
    }




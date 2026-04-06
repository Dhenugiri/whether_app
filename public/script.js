const API_KEY = "f91199db30eba248f1b55924e0d7506f";

let map;

/* TAB SWITCH */

function showTab(tab){

document.querySelectorAll(".tab").forEach(t => t.style.display="none");

document.getElementById(tab).style.display="block";

if(tab==="radar" && map){

setTimeout(()=>{
map.invalidateSize();
map.setZoom(8);
},200);

}

}

showTab("current");


/* WEATHER SEARCH */

async function getWeather(){

const city=document.getElementById("city").value;

const res=await fetch(`/weather?city=${city}`);

const data=await res.json();

displayWeather(data);

getForecast(city);

initMap(data.coord.lat,data.coord.lon);

setBackground(data.weather[0].main);

}


/* DISPLAY WEATHER */

function displayWeather(data){

document.getElementById("city-name").innerText=data.name;

document.getElementById("temp").innerText=data.main.temp+"°C";

document.getElementById("desc").innerText=data.weather[0].description;

document.getElementById("humidity").innerText=data.main.humidity+"%";

document.getElementById("wind").innerText=data.wind.speed+" m/s";

document.getElementById("pressure").innerText=data.main.pressure;

document.getElementById("feels").innerText=data.main.feels_like+"°C";

document.getElementById("icon").src=
"https://openweathermap.org/img/wn/"+data.weather[0].icon+"@2x.png";

}


/* FORECAST */

async function getForecast(city){

const res=await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
);

const data=await res.json();

const container=document.getElementById("forecast-container");

container.innerHTML="";

for(let i=0;i<5;i++){

const item=data.list[i*8];

const card=document.createElement("div");

card.className="forecast-card";

card.innerHTML=`
<h4>${new Date(item.dt_txt).toDateString().slice(0,3)}</h4>
<img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">
<p>${item.main.temp}°C</p>
`;

container.appendChild(card);

}

}


/* RADAR MAP */

function initMap(lat,lon){

if(map){
map.remove();
}

map=L.map("map").setView([lat,lon],8);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
maxZoom:19
}).addTo(map);

L.marker([lat,lon]).addTo(map);

}


/* GEOLOCATION */

function getLocationWeather(){

navigator.geolocation.getCurrentPosition(async pos=>{

const lat=pos.coords.latitude;

const lon=pos.coords.longitude;

const res=await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
);

const data=await res.json();

displayWeather(data);

initMap(lat,lon);

});

}


/* BACKGROUND */

function setBackground(type){

if(type==="Rain")
document.body.style.background="#2c3e50";

else if(type==="Clouds")
document.body.style.background="#5f6c7b";

else
document.body.style.background="#4facfe";

}
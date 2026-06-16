
const API_KEY="abda84136a347c82f1d4173254607878"



let btn=document.querySelector("button")

btn.addEventListener("click",fetchAPIData)

async function fetchAPIData(){

    let input=document.querySelector("#search")
let city=input.value.trim().toLowerCase()

    if(city==" "){
        alert("Please Enter City name first")
        return;
    }

    try{
        const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        const data=await response.json()

        if(response.status!==200){
            document.querySelector("#result").innerHTML=`<p>Something went wrong</p>`
        }

    document.querySelector("#result").innerHTML =
`
<div class="weather-report">

    <h2>${data.name}, ${data.sys.country}</h2>

    <img 
        src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" 
        alt="${data.weather[0].description}"
    >

    <p>Temperature: ${data.main.temp} °C</p>

    <p>🌡️ Feels Like: ${data.main.feels_like} °C</p>

    <p>💧 Humidity: ${data.main.humidity}%</p>

    <p>📊 Pressure: ${data.main.pressure} hPa</p>

    <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>

    <p>⏰ Timezone: UTC ${data.timezone / 3600 >= 0 ? "+" : ""}${data.timezone / 3600}</p>

    <p>☁️ Weather: ${data.weather[0].main}</p>

    <p>📝 Description: ${data.weather[0].description}</p>

</div>`
    }
    catch(error){
        console.log(error)
        document.querySelector("#result").innerHTML=`<p>{data.message}</p>`
    }


}

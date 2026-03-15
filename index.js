const input=document.getElementById("inpu")
const butt=document.getElementById("btn")

const cityname=document.getElementById("city-name")
const citytime=document.getElementById("city-time")
const citytemp=document.getElementById("city-temp")


async function getdata(cityname){
    const promise=await fetch(
        `https://api.weatherapi.com/v1/current.json?key=4988bd5f95db4b17824135212261503&q=${cityname}&aqi=yes`
    )
        return await promise.json()
}

async function data(){
    const value=input.value
    const result=await getdata(value)
    cityname.innerText=`${result.location.name}, ${result.location.country}`
    citytime.innerText=`Time: ${result.location.localtime}`
    citytemp.innerText=`${result.current.temp_c} °C`
}

butt.addEventListener("click",data)
import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"

export default function WeatherApp(){
    const [weatherInfo,setweatherInfo]=useState({
       City:"Delhi",
       feelsLike: 15.72,
       humidity: 77,
       temp: 16.05,
       tempMax: 16.05,
       tempMin: 16.05,
       weather: "mist",   
    })

    let updatedInfo=(result)=>{
        setweatherInfo(result);
    }
    return(
        <div style={{textAlign:"center"}}>
          <h1>Weather App by Anish</h1>
          <SearchBox updatedInfo={updatedInfo}/>
          <InfoBox info={weatherInfo}/>
        </div>
    )
}
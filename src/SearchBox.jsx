import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default function SearchBox({updatedInfo}){
    let[city,setCity]=useState("");
    let[error,seterror]=useState(false);
    const API_URL= "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY= "5db12526583f673123f109b4afb08b87";

    let getWeatherInfo= async()=>{
      try{
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jasonResponse = await response.json();
      console.log(jasonResponse);

      let result={
        City:city,
        temp:jasonResponse.main.temp,
        tempMin:jasonResponse.main.temp_min,
        tempMax:jasonResponse.main.temp_max,
        humidity:jasonResponse.main.humidity,
        feelsLike:jasonResponse.main.feels_like,
        weather:jasonResponse.weather[0].description,        

      };
      console.log(result)
      return result;
    }catch(err){
        throw err;
    }
    };

    let handleChange=(event)=>{
        setCity(event.target.value);
    }

    let handleSubmit= async(event) =>{
        try{
        event.preventDefault();
        console.log(city);
        setCity("");
        let newInfo= await getWeatherInfo();
        updatedInfo(newInfo);
        }catch(err){
          seterror(true)  
        }
    }
    return(
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
             <TextField id="city"
              label="City"
              value={city}
              onChange={handleChange}
              variant="outlined"
              required/><br /><br />
              <Button variant="contained" type='submit'>Search</Button>
              {error && <p style={{color:"red"}}>No such place exist</p>}
            </form>
        </div>
    )
}
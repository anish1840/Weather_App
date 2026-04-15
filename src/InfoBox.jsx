import "./InfoBox.css"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({info}){
    const INIT_URL="https://images.unsplash.com/photo-1705077296278-d82dd5c8662f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VhdGhlciUyMGFwcHxlbnwwfHwwfHx8MA%3D%3D"
    const HOT_URl="https://plus.unsplash.com/premium_photo-1731830999563-50f92ec0c27d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2VhdGhlciUyMGFwcCUyMGhvdHxlbnwwfHwwfHx8MA%3D%3D"
    const COLD_URl="https://plus.unsplash.com/premium_photo-1731830999573-d75ae9668b3d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d2VhdGhlciUyMGFwcCUyMGNvbGR8ZW58MHx8MHx8fDA%3D"
    const RAIN_URl="https://plus.unsplash.com/premium_photo-1675968514495-7f3be70dddd6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2VhdGhlciUyMGFwcCUyMHJhaW58ZW58MHx8MHx8fDA%3D"
    return (
        <div className="InfoBox">
            <div className="cardContainer">
    <Card sx={{ maxWidth: 345 }}>
           <CardMedia
           sx={{ height: 140 }}
           image={info.humidity>80? RAIN_URl :(info.temp>15)?HOT_URl:COLD_URl}
           title="green iguana"
           />
           <CardContent>
           <Typography gutterBottom variant="h5" component="div">
           {info.City} {info.humidity>80?<ThunderstormIcon/>:(info.temp>15)?<SunnyIcon/>:<AcUnitIcon/>}
           </Typography>
          <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary'}}>
          <p>Temperature ={info.temp}&deg;C</p>
          <p>Humidity ={info.humidity}</p>
          <p>Min Temp ={info.tempMin}&deg;C</p>
          <p>Max Temp ={info.tempMax}&deg;C</p>
          <p>The weathers can be describe as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C</p>
          </Typography>
          </CardContent>
     
    </Card>
            </div>

        </div>
    )
}
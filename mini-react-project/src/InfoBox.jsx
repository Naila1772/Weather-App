import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox({ info }) {
    const hot_url="https://images.unsplash.com/photo-1419833173245-f59e1b93f9ee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3Vubnl8ZW58MHx8MHx8fDA%3D";
    const cold_url="https://images.unsplash.com/photo-1607857673310-bcb3954b8d41?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const rain_url="https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbnl8ZW58MHx8MHx8fDA%3D";
    const cold_icon = <AcUnitIcon />;
    const hot_icon = <SunnyIcon />;
    const rain_icon = <ThunderstormIcon />;
    return (
        <div className='infobox'>
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 350, width:'50%',minHeight:170}}>
                <CardMedia
                    sx={{ height:170 }}
                    image={info.humidity>80? rain_url: info.temp <17 ? cold_url : hot_url}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city} {info.humidity>80? rain_icon: info.temp <17 ? cold_icon : hot_icon}
                    </Typography>
                    <Typography variant={"body2"} color={"text.secondary"} component={"span"}>
                        <p>Temperature: {info.temp}°C</p>
                        <p>Min Temperature: {info.tempMin}°C</p>
                        <p>Max Temperature: {info.tempMax}°C</p>
                        <p>Humidity: {info.humidity}%</p>
                        <p>Feels Like: {info.feelsLike}&deg;C</p>
                        <p>Weather: {info.weather}</p>
                    </Typography>
                </CardContent>
            </Card>
            </div>
        </div>

    );
}
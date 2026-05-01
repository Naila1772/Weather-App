import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({ updateWeather }) {
    let [city, setcity] = useState('');
    let [error, seterror] = useState(false);
    const Api_url = "https://api.openweathermap.org/data/2.5/weather?";
    const Api_key = "9cddabd64b528ccee58c48b61a6fbd26";

    let getCityData = async () => {
        let response = await fetch(`${Api_url}q=${city}&appid=${Api_key}&units=metric`);
        let data = await response.json();
        let result = {
            city: city,
            temp: data.main.temp,
            tempMin: data.main.temp_min,
            tempMax: data.main.temp_max,
            humidity: data.main.humidity,
            feelsLike: data.main.feels_like,
            weather: data.weather[0].description,
        };
        console.log(result);
        return result;
    };

    let handleChange = (e) => {
        setcity(e.target.value);
    };

    let handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let newData = await getCityData();
            updateWeather(newData);
            setcity('');
            seterror(false);
        } catch {
            seterror(true);
        }
    };

    return (
        <div className='searchbox'>
            <h1>Weather App</h1>
            <h3>Search for the weather</h3>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="city name" variant="outlined" required value={city}
                    onChange={handleChange} />
                <br></br> <br></br>
                <Button variant="contained" type="submit">
                    Search
                </Button>
                {error && <p style={{ color: 'red' }}>No such city found</p>}
            </form>
        </div>
    );
}

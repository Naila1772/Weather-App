import { useContext, useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
    const [weatherData, setWeatherData] = useState({
        city: "Kolkata",
        temp: 26.97,
        tempMin: 26.97,
        tempMax: 26.97,
        humidity: 78,
        feelsLike: 29.49,
        weather: "haze"
    });

    const updateWeather = (newData) => {
        setWeatherData(newData);
    };

    return (
        <div>
                <SearchBox updateWeather={updateWeather} />
                <InfoBox info={weatherData} />
       </div>
    );
}
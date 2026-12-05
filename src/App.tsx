
import { useState } from 'react';
import './App.css'

type Weather = {
main: {
  temp_max: number,
  temp_min: number,
  feels_like: number,
  humidity: number,
  grnd_level: number,
}
}
type WeatherResponse =  "metric";

function App(){
const [message, setMessage] = useState('ボタンを押して下さい')

async function getWeather(): Promise<void>{
setMessage('天気を取得中...')
const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
const units: WeatherResponse = 'metric';
const url = `https://api.openweathermap.org/data/2.5/weather?q=Osaka&units=${units}&appid=${apiKey}`;
try{
const response = await fetch(url);
const data: Weather = await response.json();
console.log(data.main)
;
setMessage(`
大阪の最高気温は${data.main.temp_max.toFixed(0)}℃です
気温は${data.main.temp_min.toFixed(0)}℃です,
体感は${data.main.feels_like.toFixed(0)}℃です,
湿度は${data.main.humidity}%です,
地上気圧は${data.main.grnd_level}hPaです`);
}catch(error){
setMessage('天気の取得に失敗しました');
}
}
  return (
    <div className="App">
      <h1>Weather App</h1>
      <button onClick={getWeather}>天気を取得する </button>
      <p>{message}</p>
    </div>
  )
}

export default App

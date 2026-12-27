import { WeatherSchema, Weather } from "./weather.schema";

export async function getWeather(latitude:number, longitude:number):Promise<Weather>{
    const requestUrl = new URL("https://api.open-meteo.com/v1/forecast")
    requestUrl.searchParams.set("latitude", String(latitude))
    requestUrl.searchParams.set("longitude", String(longitude))
    requestUrl.searchParams.set("current", "temperature_2m,wind_speed_10m")

    const response = await fetch(requestUrl, { signal: AbortSignal.timeout(5000)})
    if(!response.ok) throw new Error(`Weather fetch failed: ${response.status}`);
    const data = await response.json()
    const weatherDetails = WeatherSchema.parse(data.current)
    const weather: Weather = {
        time: weatherDetails.time,
        temperature: weatherDetails.temperature_2m,
        windSpeed: weatherDetails.wind_speed_10m
    }
    return weather;

}

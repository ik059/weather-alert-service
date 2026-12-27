 import { CityDetailsSchema, City } from './weather.schema'

export async function findCity(city: string): Promise<City | null> {
    const requestUrl = new URL("https://geocoding-api.open-meteo.com/v1/search")
    requestUrl.searchParams.set("name",city)
    requestUrl.searchParams.set("count","1")

    const response = await fetch(requestUrl, { signal: AbortSignal.timeout(5000)})
    if(!response.ok) throw new Error(`City search failed: ${response.status}`);
    const data = await response.json()
    if(!data.results?.[0]){
        console.log("City name is not correct")
        return null;
    }
    let cityDetails: City = CityDetailsSchema.parse(data.results[0])
    console.log(cityDetails)
    return cityDetails;
}

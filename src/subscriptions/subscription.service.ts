
import { NewSubscription } from './subscription.schema'
import { findCity } from '../weather/geocoding.client'
import { saveSubscription } from './subscription.repository'
import { City } from '../weather/weather.schema';


export async function createSubscription(subscription: NewSubscription) {
    let data: City | null;
    try{
        data = await findCity(subscription.city)
    } catch(error) {
        console.error("lookup failed: ", error)
        return saveSubscription({ ...subscription, latitude:null,longitude: null, status:"pending"})
    }
    if(!data) {
             return null
    }
    else{
             return saveSubscription({ ...subscription, latitude:data.latitude,longitude: data.longitude, status:"active"})
    }

}
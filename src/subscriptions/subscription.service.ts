
import { NewSubscription } from './subscription.schema'
import { findCity } from '../weather/geocoding.client'
import { saveSubscription } from './subscription.repository'

export async function createSubscription(subscription: NewSubscription) {
    const data = await findCity(subscription.city)
    if(!data) throw new Error("City not handeled yet")
    return saveSubscription({ ...subscription, latitude:data.latitude,longitude: data.longitude, status:"active"})
}
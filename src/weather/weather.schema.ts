import { z } from "zod"

export const CityDetailsSchema = z.object({
    name: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    country: z.string().optional()
})

export type City = z.infer<typeof CityDetailsSchema>

export const WeatherSchema = z.object({
    time:z.string(),
    temperature_2m:z.number(),
    wind_speed_10m:z.number()
})

export type Weather = {
    time: string,
    temperature: number,
    windSpeed: number
}
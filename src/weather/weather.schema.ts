import { z } from "zod"

export const CityDetailsSchema = z.object({
    name: z.string(),
    latitude: z.number(),
    longitude: z.number(),
    country: z.string().optional()
})

export type City = z.infer<typeof CityDetailsSchema>
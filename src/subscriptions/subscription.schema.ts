import { z } from "zod";

export const newSubscriptionSchema = z.object({
    userId: z.number().int().positive(),
    city:z.string().trim().min(1),
    metric: z.enum(["temperature","wind","rain"]),
    direction: z.enum(["above","below"]),
    threshold: z.number(),
    webhookUrl: z.url({ protocol: /^https?$/ })
})

export type NewSubscription = z.infer<typeof newSubscriptionSchema>
import type { NewSubscription } from "./subscription.schema"

export type Subscription = NewSubscription & { id: number, createdAt: Date, latitude: number | null, longitude: number | null, status: "pending" | "active" | "failed"}

export type SubscriptionToSave = Omit<Subscription, "id" | "createdAt">;
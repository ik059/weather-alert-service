import type { NewSubscription } from "./subscription.schema"

export type Subscription = NewSubscription & { id: number, createdAt: Date}

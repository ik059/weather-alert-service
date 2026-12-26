type Metric = "temperature" | "wind" | "rain"
type Direction = "above" | "below"
export type Subscription = {
    id: number,
    userId: number,
    city: string,
    metric: Metric,
    direction: Direction,
    threshold: number,
    webhookUrl: string,
    createdAt: string
}

export type NewSubscription = {
    userId: number,
    city: string,
    metric: Metric,
    direction: Direction,
    threshold: number,
    webhookUrl: string
}
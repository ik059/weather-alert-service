type Metric = "temperature" | "wind" | "rain"
type Direction = "above" | "below"
export type Subscription = {
    id: number,
    city: string,
    metric: Metric,
    direction: Direction,
    threshold: number,
    webhookUrl: string
}

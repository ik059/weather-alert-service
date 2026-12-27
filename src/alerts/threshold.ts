export function checkAlert(temperature: number, direction: "above" | "below", threshold: number): boolean{
    if(direction === 'above') return temperature > threshold;
    return temperature < threshold
}
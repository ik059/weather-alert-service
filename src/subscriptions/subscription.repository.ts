import { pool } from "../db/pool";
import { Subscription, SubscriptionToSave} from './subscription.types'

export async function saveSubscription(subscription: SubscriptionToSave): Promise<Subscription>  {
   
    const result = await pool.query<Subscription>(
        `
        INSERT INTO subscriptions (user_id, city, metric,direction,threshold,webhook_url,latitude, longitude,status)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING id, user_id AS "userId", city, metric, direction,threshold, webhook_url as "webhookUrl", created_at as "createdAt",latitude, longitude,status`,
        [   subscription.userId,
            subscription.city, 
            subscription.metric, 
            subscription.direction, 
            subscription.threshold, 
            subscription.webhookUrl,
            subscription.latitude,
            subscription.longitude,
            subscription.status
        ]  
    );
    return result.rows[0]

}

export async function getSubscriptions(): Promise<Subscription[]>{
    const subscriptions = await pool.query (
        `SELECT id, user_id AS "userId", city, metric,direction, threshold, webhook_url as "webhookUrl", created_at as "createdAt", latitude, longitude, status
         FROM subscriptions
         ORDER BY id
        ` )
    return subscriptions.rows
}

export async function deleteSubscription(id:number):Promise<boolean>{
    const deleteSubscription = await pool.query (
        `DELETE FROM subscriptions WHERE id=$1`,
        [id]
    )
    return deleteSubscription.rowCount === 1;
}
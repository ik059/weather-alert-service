import { Router } from 'express';
import { saveSubscription, getSubscriptions } from './subscription.repository';

export const subbsriptionRouter = Router()

subbsriptionRouter.post('/', async (req, res) =>{
    const subscription = await saveSubscription(req.body);
    return res.status(201).json(subscription)
})

subbsriptionRouter.get('/', async (req, res) =>{
    const subscriptions = await getSubscriptions();
    return res.status(200).json(subscriptions)
})
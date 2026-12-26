import { Router } from 'express';
import { saveSubscription } from './subscription.repository';

export const bookRouter = Router()

bookRouter.post('/', async (req, res) =>{
    const subscription = await saveSubscription(req.body);
    return res.status(201).json(subscription)
})
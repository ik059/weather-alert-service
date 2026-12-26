import { Router } from 'express';
import { saveSubscription, getSubscriptions, deleteSubscription } from './subscription.repository';
import { newSubscriptionSchema } from './subscription.schema'
export const subsriptionRouter = Router()

subsriptionRouter.post('/', async (req, res) =>{
    const validation = newSubscriptionSchema.safeParse(req.body)
    if(!validation.success){
        return res.status(400).json({message: validation.error.issues})
    }
    const subscription = await saveSubscription(validation.data);
    return res.status(201).json(subscription)
})

subsriptionRouter.get('/', async (req, res) =>{
    const subscriptions = await getSubscriptions();
    return res.status(200).json(subscriptions)
})

subsriptionRouter.delete("/:id", async (req, res)=>{
    if(!Number.isInteger(req.params.id)){
        return res.status(400).json({message: "ID must be a Integer number"})
    }
    const id = Number(req.params.id)
    const result = await deleteSubscription(id)
    if(result){
        return res.status(204).send()
    }
    else{
        return res.status(404).json({message: "Subscription not found"})
    }  
})
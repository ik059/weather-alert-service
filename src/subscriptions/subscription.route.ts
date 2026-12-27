import { Router } from 'express';
import { getSubscriptions, deleteSubscription } from './subscription.repository';
import { newSubscriptionSchema } from './subscription.schema'
import { createSubscription } from './subscription.service'

export const subsriptionRouter = Router()

subsriptionRouter.post('/', async (req, res) =>{
    const validation = newSubscriptionSchema.safeParse(req.body)
    if(!validation.success){
        return res.status(400).json({message: validation.error.issues})
    }
    const subscription = await createSubscription(validation.data);
    if(!subscription){
        return res.status(400).json({message:"City Not Found"})
    }
    const code = subscription.status === "active" ? 201 : 202;
    return res.status(code).json(subscription);
})

subsriptionRouter.get('/', async (req, res) =>{
    const subscriptions = await getSubscriptions();
    return res.status(200).json(subscriptions)
})

subsriptionRouter.delete("/:id", async (req, res)=>{
    const id = Number(req.params.id)
    if(!Number.isInteger(id)){
        return res.status(400).json({message: "ID must be a Integer number"})
    }
    const result = await deleteSubscription(id)
    if(result){
        return res.status(204).send()
    }
    else{
        return res.status(404).json({message: "Subscription not found"})
    }  
})
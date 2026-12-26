import express from 'express';
import { pool } from './db/pool'
import { subsriptionRouter } from './subscriptions/subscription.route';
import { errorHandler } from './middleware/error-handler'

const app = express()

app.use(express.json())


app.get("/health", async (req, res)=>{
    try{
        const result = await pool.query("SELECT now()")
        res.json({status:"ok", database:"ok"})
    }
    catch(error){
        console.log(error)
        res.status(503).json({message:"Internal server error"})
    }
})

app.use('/subscriptions', subsriptionRouter)
app.use(errorHandler)

export default app;
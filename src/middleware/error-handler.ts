import type { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, req, res, next) =>{
    console.log(err)
    if(err.code == 23505){
        res.status(409).json({message: "Email already exist"})
        return;
    }
    if(err.code == 23503){
        res.status(400).json({message: "User doesn't exist"})
        return;
    }
    console.error(err)
    res.status(500).json({message: "Internal Server Error!"})
}
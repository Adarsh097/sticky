import type { NextFunction, Request, Response } from "express";
import ratelimit from "../configs/upstash.js";
import HTTP from "../lib/status.codes.js";


const rateLimiterMiddleware = async (req: Request, res: Response, next: NextFunction)=>{
    try {
        const {success} = await ratelimit.limit("my-rate-limit");

        if(!success){
            return res.status(HTTP.RATE_LIMIT_EXCEED).json({
                message : "Too many request, please try again later."
            })
        }
        next();
    } catch (error) {
        next(error);
    }
}
export default rateLimiterMiddleware;
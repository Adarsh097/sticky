import type { Request, Response } from "express";
import prisma from "../configs/prisma.js";
import HTTP from "../lib/status.codes.js";

const createNote = async(req:Request,res:Response)=>{
    try {
        const {title,content} = req.body;
        if(!title || !content){
            return res.status(HTTP.BAD_REQUEST).json({
                success : false,
                error: "Required both title and content"
            })
        }


        const createdNote = await prisma.note.create({
            data: {
                title : title,
                content : content
            }
        })

        return res.status(HTTP.CREATED).json({
            success : true,
            message: "note added successfully.",
            data : createNote

        })

        
    } catch (error) {
        return res.status(HTTP.INTERNAL_SERVER_ERROR).json({
            success: false,
            error: "internal server error"
        })
    }
}

export default createNote;
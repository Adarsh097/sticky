import type { Request, Response } from "express";
import HTTP from "../lib/status.codes.js";
import prisma from "../configs/prisma.js";

const getNoteById = async (req:Request, res:Response)=>{
    try {
        const noteId = String(req.params.id);
        

        if(!noteId){
            return res.status(HTTP.BAD_REQUEST).json({
                success : false,
                error : "Invalid request: noteId not provided."
            })
        }

        const note = await prisma.note.findUnique({
            where:{
                id : noteId as string
            },
            select: {
                id: true,
                title : true,
                content: true
            }
        })

        if(!note){
            return res.status(HTTP.NOT_FOUND).json({
                success : false,
                error : "Note not found"
            })
        }

        return res.status(HTTP.OK).json({
            success : true,
            data : note
        })
        
    } catch (error) {
        return res.status(HTTP.INTERNAL_SERVER_ERROR).json({
            success : false,
            error : "internal server error"
        })
    }
}

export default getNoteById;
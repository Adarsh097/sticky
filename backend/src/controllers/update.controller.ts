import type { Request, Response } from "express";
import HTTP from "../lib/status.codes.js";
import prisma from "../configs/prisma.js";


const updateNote = async(req: Request, res: Response)=>{
    try {
        const noteId = String(req.params.id);

        if(!noteId){
            return res.status(HTTP.NOT_FOUND).json({
                success : false,
                error : "Invalid request: noteId not provided"
            })
        }

        const data = req.body;

        const  updatedNote = await prisma.note.update({
            where:{
               id: noteId
            },
            data: data,
            select : {
                id: true,
                title : true,
                content : true
            }
        })

        return res.status(HTTP.OK).json({
            success  : true,
            message : "note updated successfully.",
            data : updatedNote
        })


    } catch (error) {
        return res.status(HTTP.INTERNAL_SERVER_ERROR).json({
            success : false,
            error : "internal server error"
        })
    }
}

export default updateNote;
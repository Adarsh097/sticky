import HTTP from "../lib/status.codes.js";
import prisma from "../configs/prisma.js";
const getAllNotes = async (req, res) => {
    try {
        const data = await prisma.note.findMany({
            select: {
                id: true,
                title: true,
                content: true
            }
        });
        if (!data) {
            res.status(HTTP.NOT_FOUND).json({
                success: false,
                error: "no note found"
            });
            return;
        }
        return res.status(HTTP.OK).json({
            success: true,
            data: data
        });
    }
    catch (error) {
        return res.status(HTTP.INTERNAL_SERVER_ERROR).json({
            success: false,
            error: "internal server error"
        });
    }
};
export default getAllNotes;
//# sourceMappingURL=getAll.controller.js.map
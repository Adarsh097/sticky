import HTTP from "../lib/status.codes.js";
import prisma from "../configs/prisma.js";
const deleteNote = async (req, res) => {
    try {
        const noteId = String(req.params.id);
        if (!noteId) {
            return res.status(HTTP.NOT_FOUND).json({
                success: false,
                error: "Invalid request: noteId not provided",
            });
        }
        const deletedNote = await prisma.note.delete({
            where: {
                id: noteId
            },
            select: {
                id: true,
                title: true,
                content: true
            }
        });
        return res.status(HTTP.OK).json({
            success: true,
            message: "note deleted successfully",
            data: deletedNote
        });
    }
    catch (error) {
        return res.status(HTTP.INTERNAL_SERVER_ERROR).json({
            success: false,
            error: "internal server error"
        });
    }
};
export default deleteNote;
//# sourceMappingURL=delete.controller.js.map
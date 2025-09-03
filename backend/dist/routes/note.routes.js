import express from "express";
import controller from "../controllers/index.js";
const NoteRouter = express.Router();
NoteRouter.post('/', controller.createNote);
NoteRouter.get('/', controller.getAllNotes);
NoteRouter.get("/:id", controller.getNoteById);
NoteRouter.put('/:id', controller.updateNote);
NoteRouter.delete("/:id", controller.deleteNote);
export default NoteRouter;
//# sourceMappingURL=note.routes.js.map
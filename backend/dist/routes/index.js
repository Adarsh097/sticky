import express from "express";
import NoteRouter from "./note.routes.js";
const router = express.Router();
router.use('/v1/notes', NoteRouter);
export default router;
//# sourceMappingURL=index.js.map
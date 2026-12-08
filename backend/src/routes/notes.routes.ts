import { Router } from "express";
import {
  createNoteCtrl,
  deleteAllCtrl,
  deleteByIdCtrl,
  getNoteByIdCtrl,
  listAllNotesCtrl
} from "../controller/note.controller.js";

const notesRouter = Router();

notesRouter.get("/", listAllNotesCtrl);
notesRouter.post("/", createNoteCtrl);
notesRouter.delete("/", deleteAllCtrl);
notesRouter.get("/:id", getNoteByIdCtrl);
notesRouter.delete("/:id", deleteByIdCtrl);

export default notesRouter;

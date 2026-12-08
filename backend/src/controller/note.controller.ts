import type { Request, Response } from "express";
import type { Note } from "../types/note.type.js";
import NoteDao from "../DAO/note.dao.js";
import sendResponse from "../utils/response.utils.js";

export async function createNoteCtrl(req: Request<{}, {}, Pick<Note, "title" | "content">>, res: Response) {

    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    const content = typeof req.body?.content === "string" ? req.body.content.trim() : "";

    if (!title || !content) {
        return sendResponse(res, 400, "Title and content are required");
    }

    const newNote = await NoteDao.createNote({ title, content });

    return sendResponse(res, 201, "Note created successfully", newNote);
}


export async function getNoteByIdCtrl(req: Request<{ id: string }, {}, {}>, res: Response) {
    const { id } = req.params;

    const note = await NoteDao.getNoteById(id);

    if (!note) {
        return sendResponse(res, 404, "Note not found");
    }

    return sendResponse(res, 200, "Note retrieved successfully", note);
}



export async function listAllNotesCtrl(_req: Request, res: Response) {
    const notes = await NoteDao.listNotes();
    return sendResponse(res, 200, "Notes fetched successfully", notes);
}



export async function deleteByIdCtrl(req: Request<{ id: string }, {}, {}>, res: Response) {
    const { id } = req.params;
    const deletedNote = await NoteDao.deleteById(id);

    if (!deletedNote) {
        return sendResponse(res, 404, "Note not found");
    }

    return sendResponse(res, 200, "Note deleted successfully", deletedNote);
}



export async function deleteAllCtrl(req: Request, res: Response) {
    const deleteResult = await NoteDao.deleteNotes();
    return sendResponse(res, 200, "All notes deleted successfully", deleteResult);
}
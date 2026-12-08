import noteModel from "../models/notes.model.js";
import type NoteModel from "../models/notes.model.js"
import type {Note, NoteDocument } from "../types/note.type.js"

class NoteDao {
    private noteModal: typeof NoteModel

    constructor(noteModal: typeof NoteModel){
        this.noteModal = noteModel
    }

    async createNote(note: Pick<Note, "title" | "content">): Promise<NoteDocument>{
        const newNote = await this.noteModal.create(note);
        return newNote
    }

    async getNoteById(id:string) : Promise<NoteDocument | null> {
        const note = await this.noteModal.findById(id);
        return note;
    }

    async listNotes(): Promise<NoteDocument[]>{
        const notes = await this.noteModal.find().sort({ createdAt: -1 });
        return notes;
    }

    async deleteNotes(): Promise<{deleteCount : number}>{
        const result = await this.noteModal.deleteMany({});
        return {deleteCount: result.deletedCount};
    }

    async deleteById( id: string): Promise<NoteDocument | null> {
        const deletedNote = await this.noteModal.findByIdAndDelete(id);
        return deletedNote;
    }

}

const NoteDaoInstance = new NoteDao(noteModel)

export default NoteDaoInstance;

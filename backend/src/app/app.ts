import express from "express";
import morgan from "morgan";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import notesRouter from "../routes/notes.routes.js";


const app = express();
const frontendPath = resolve(dirname(fileURLToPath(import.meta.url)), "../../../frontend");

app.use(express.json());
app.use(morgan("dev"));
app.use("/api/notes", notesRouter);
app.use(express.static(frontendPath));

export default app;
import express from "express";

import auth from "../middleware/authMiddleware.js";

import {
createNote,
getNotes,
updateNote,
deleteNote
} from "../controllers/noteController.js";

const router=express.Router();

router.post("/notes",auth,createNote);

router.get("/notes",auth,getNotes);

router.put("/notes/:id",auth,updateNote);

router.delete("/notes/:id",auth,deleteNote);

export default router;